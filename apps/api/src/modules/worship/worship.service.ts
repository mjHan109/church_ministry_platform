import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../../common/services/audit.service';
import { PaginationQueryDto, paginationSkip } from '../../common/dto/pagination-query.dto';
import { paginated } from '../../common/dto/paginated-response.dto';
import {
  AddSetlistItemDto,
  CreateRehearsalDto,
  CreateSetlistDto,
  CreateSongDto,
  ReorderSetlistItemsDto,
  UpdateSetlistDto,
  UpdateSongDto,
} from './dto/worship.dto';

import { randomUUID } from 'crypto';

type RehearsalMeta = {
  id: string;
  scheduledAt: string;
  notes?: string;
};

type SetlistMetadata = {
  rehearsals?: RehearsalMeta[];
};

@Injectable()
export class WorshipService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async listSongs(tenantId: string, query: PaginationQueryDto, q?: string) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const where: Prisma.SongWhereInput = {
      tenantId,
      ...(q
        ? {
            OR: [
              { title: { contains: q, mode: 'insensitive' } },
              { artist: { contains: q, mode: 'insensitive' } },
            ],
          }
        : {}),
    };
    const [data, total] = await Promise.all([
      this.prisma.song.findMany({
        where,
        skip: paginationSkip(page, limit),
        take: limit,
        orderBy: { createdAt: query.order ?? 'desc' },
      }),
      this.prisma.song.count({ where }),
    ]);
    return paginated(data, page, limit, total);
  }

  async createSong(tenantId: string, actorId: string, dto: CreateSongDto) {
    const song = await this.prisma.song.create({
      data: {
        tenantId,
        title: dto.title,
        artist: dto.artist,
        key: dto.key,
        chords: dto.chords as Prisma.InputJsonValue | undefined,
      },
    });
    await this.audit.log({
      tenantId,
      actorId,
      action: 'create',
      resourceType: 'songs',
      resourceId: song.id,
    });
    return song;
  }

  async updateSong(
    tenantId: string,
    actorId: string,
    id: string,
    dto: UpdateSongDto,
  ) {
    await this.ensureSong(tenantId, id);
    const song = await this.prisma.song.update({
      where: { id },
      data: {
        title: dto.title,
        artist: dto.artist,
        key: dto.key,
        chords: dto.chords as Prisma.InputJsonValue | undefined,
      },
    });
    await this.audit.log({
      tenantId,
      actorId,
      action: 'update',
      resourceType: 'songs',
      resourceId: id,
    });
    return song;
  }

  async deleteSong(tenantId: string, actorId: string, id: string) {
    await this.ensureSong(tenantId, id);
    await this.prisma.song.delete({ where: { id } });
    await this.audit.log({
      tenantId,
      actorId,
      action: 'delete',
      resourceType: 'songs',
      resourceId: id,
    });
    return { id };
  }

  async listSetlists(tenantId: string, query: PaginationQueryDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const where = { tenantId };
    const [rows, total] = await Promise.all([
      this.prisma.worshipSetlist.findMany({
        where,
        skip: paginationSkip(page, limit),
        take: limit,
        orderBy: { serviceDate: query.order ?? 'desc' },
        include: { _count: { select: { items: true } } },
      }),
      this.prisma.worshipSetlist.count({ where }),
    ]);
    const data = rows.map(({ _count, ...row }) => ({
      ...row,
      songCount: _count.items,
    }));
    return paginated(data, page, limit, total);
  }

  async getSetlist(tenantId: string, id: string) {
    const setlist = await this.prisma.worshipSetlist.findFirst({
      where: { id, tenantId },
      include: {
        items: {
          orderBy: { orderIndex: 'asc' },
          include: { song: true },
        },
      },
    });
    if (!setlist) {
      throw new NotFoundException('Setlist not found');
    }
    return setlist;
  }

  async createSetlist(
    tenantId: string,
    actorId: string,
    dto: CreateSetlistDto,
  ) {
    const setlist = await this.prisma.worshipSetlist.create({
      data: {
        tenantId,
        departmentId: dto.departmentId,
        serviceDate: new Date(dto.serviceDate),
        status: dto.status ?? 'draft',
      },
    });
    await this.audit.log({
      tenantId,
      actorId,
      action: 'create',
      resourceType: 'worship_setlists',
      resourceId: setlist.id,
    });
    return setlist;
  }

  async updateSetlist(
    tenantId: string,
    actorId: string,
    id: string,
    dto: UpdateSetlistDto,
  ) {
    await this.getSetlist(tenantId, id);
    const setlist = await this.prisma.worshipSetlist.update({
      where: { id },
      data: {
        serviceDate: dto.serviceDate ? new Date(dto.serviceDate) : undefined,
        status: dto.status,
      },
    });
    await this.audit.log({
      tenantId,
      actorId,
      action: dto.status === 'published' ? 'publish' : 'update',
      resourceType: 'worship_setlists',
      resourceId: id,
    });
    return setlist;
  }

  async addSetlistItem(
    tenantId: string,
    actorId: string,
    setlistId: string,
    dto: AddSetlistItemDto,
  ) {
    await this.getSetlist(tenantId, setlistId);
    await this.ensureSong(tenantId, dto.songId);
    const item = await this.prisma.setlistItem.create({
      data: {
        setlistId,
        songId: dto.songId,
        orderIndex: dto.orderIndex,
      },
      include: { song: true },
    });
    await this.audit.log({
      tenantId,
      actorId,
      action: 'update',
      resourceType: 'worship_setlists',
      resourceId: setlistId,
      metadata: { itemId: item.id },
    });
    return item;
  }

  async reorderSetlistItems(
    tenantId: string,
    actorId: string,
    setlistId: string,
    dto: ReorderSetlistItemsDto,
  ) {
    await this.getSetlist(tenantId, setlistId);
    await this.prisma.$transaction(
      dto.itemIds.map((itemId, index) =>
        this.prisma.setlistItem.update({
          where: { id: itemId },
          data: { orderIndex: index },
        }),
      ),
    );
    await this.audit.log({
      tenantId,
      actorId,
      action: 'update',
      resourceType: 'worship_setlists',
      resourceId: setlistId,
      metadata: { reorder: true },
    });
    return this.getSetlist(tenantId, setlistId);
  }

  async removeSetlistItem(
    tenantId: string,
    actorId: string,
    setlistId: string,
    itemId: string,
  ) {
    await this.getSetlist(tenantId, setlistId);
    await this.prisma.setlistItem.deleteMany({
      where: { id: itemId, setlistId },
    });
    await this.audit.log({
      tenantId,
      actorId,
      action: 'update',
      resourceType: 'worship_setlists',
      resourceId: setlistId,
      metadata: { removedItemId: itemId },
    });
    return { itemId };
  }

  async listRehearsals(tenantId: string) {
    const setlists = await this.prisma.worshipSetlist.findMany({
      where: { tenantId },
      select: { id: true, metadata: true, serviceDate: true },
    });
    const rehearsals: Array<
      RehearsalMeta & { setlistId: string; serviceDate: Date }
    > = [];
    for (const setlist of setlists) {
      const meta = (setlist.metadata ?? {}) as SetlistMetadata;
      for (const r of meta.rehearsals ?? []) {
        rehearsals.push({
          ...r,
          setlistId: setlist.id,
          serviceDate: setlist.serviceDate,
        });
      }
    }
    return { data: rehearsals };
  }

  async createRehearsal(
    tenantId: string,
    actorId: string,
    dto: CreateRehearsalDto,
  ) {
    const setlist = await this.getSetlist(tenantId, dto.setlistId);
    const meta = (setlist.metadata ?? {}) as SetlistMetadata;
    const rehearsal: RehearsalMeta = {
      id: randomUUID(),
      scheduledAt: dto.scheduledAt,
      notes: dto.notes,
    };
    const rehearsals = [...(meta.rehearsals ?? []), rehearsal];
    await this.prisma.worshipSetlist.update({
      where: { id: setlist.id },
      data: { metadata: { ...meta, rehearsals } },
    });
    await this.audit.log({
      tenantId,
      actorId,
      action: 'create',
      resourceType: 'rehearsals',
      resourceId: setlist.id,
    });
    return { setlistId: setlist.id, ...rehearsal };
  }

  private async ensureSong(tenantId: string, id: string) {
    const song = await this.prisma.song.findFirst({ where: { id, tenantId } });
    if (!song) {
      throw new NotFoundException('Song not found');
    }
    return song;
  }
}
