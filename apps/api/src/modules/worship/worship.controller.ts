import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { PermissionCode } from '@cmos/shared';
import { WorshipService } from './worship.service';
import {
  AddSetlistItemDto,
  CreateRehearsalDto,
  CreateSetlistDto,
  CreateSongDto,
  ReorderSetlistItemsDto,
  UpdateSetlistDto,
  UpdateSongDto,
} from './dto/worship.dto';
import { RequirePermission } from '../../common/decorators/require-permission.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { TenantId } from '../../common/decorators/tenant-id.decorator';
import type { JwtPayload } from '../../common/types/auth.types';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';

@ApiTags('worship')
@ApiBearerAuth()
@Controller('worship')
export class WorshipController {
  constructor(private readonly worshipService: WorshipService) {}

  @Get('songs')
  @RequirePermission('songs:read' satisfies PermissionCode)
  @ApiOperation({ summary: 'List songs' })
  listSongs(
    @TenantId() tenantId: string,
    @Query() query: PaginationQueryDto,
    @Query('q') q?: string,
  ) {
    return this.worshipService.listSongs(tenantId, query, q);
  }

  @Post('songs')
  @RequirePermission('songs:create' satisfies PermissionCode)
  createSong(
    @TenantId() tenantId: string,
    @CurrentUser() user: JwtPayload,
    @Body() dto: CreateSongDto,
  ) {
    return this.worshipService.createSong(tenantId, user.sub, dto);
  }

  @Patch('songs/:id')
  @RequirePermission('songs:update' satisfies PermissionCode)
  updateSong(
    @TenantId() tenantId: string,
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
    @Body() dto: UpdateSongDto,
  ) {
    return this.worshipService.updateSong(tenantId, user.sub, id, dto);
  }

  @Delete('songs/:id')
  @RequirePermission('songs:delete' satisfies PermissionCode)
  deleteSong(
    @TenantId() tenantId: string,
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
  ) {
    return this.worshipService.deleteSong(tenantId, user.sub, id);
  }

  @Get('setlists')
  @RequirePermission('setlists:read' satisfies PermissionCode)
  listSetlists(
    @TenantId() tenantId: string,
    @Query() query: PaginationQueryDto,
  ) {
    return this.worshipService.listSetlists(tenantId, query);
  }

  @Get('setlists/:id')
  @RequirePermission('setlists:read' satisfies PermissionCode)
  getSetlist(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.worshipService.getSetlist(tenantId, id);
  }

  @Post('setlists')
  @RequirePermission('setlists:create' satisfies PermissionCode)
  createSetlist(
    @TenantId() tenantId: string,
    @CurrentUser() user: JwtPayload,
    @Body() dto: CreateSetlistDto,
  ) {
    return this.worshipService.createSetlist(tenantId, user.sub, dto);
  }

  @Patch('setlists/:id')
  @RequirePermission('setlists:update' satisfies PermissionCode)
  updateSetlist(
    @TenantId() tenantId: string,
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
    @Body() dto: UpdateSetlistDto,
  ) {
    return this.worshipService.updateSetlist(tenantId, user.sub, id, dto);
  }

  @Post('setlists/:id/items')
  @RequirePermission('setlists:update' satisfies PermissionCode)
  addItem(
    @TenantId() tenantId: string,
    @CurrentUser() user: JwtPayload,
    @Param('id') setlistId: string,
    @Body() dto: AddSetlistItemDto,
  ) {
    return this.worshipService.addSetlistItem(
      tenantId,
      user.sub,
      setlistId,
      dto,
    );
  }

  @Patch('setlists/:id/items/reorder')
  @RequirePermission('setlists:update' satisfies PermissionCode)
  reorderItems(
    @TenantId() tenantId: string,
    @CurrentUser() user: JwtPayload,
    @Param('id') setlistId: string,
    @Body() dto: ReorderSetlistItemsDto,
  ) {
    return this.worshipService.reorderSetlistItems(
      tenantId,
      user.sub,
      setlistId,
      dto,
    );
  }

  @Delete('setlists/:id/items/:itemId')
  @RequirePermission('setlists:update' satisfies PermissionCode)
  removeItem(
    @TenantId() tenantId: string,
    @CurrentUser() user: JwtPayload,
    @Param('id') setlistId: string,
    @Param('itemId') itemId: string,
  ) {
    return this.worshipService.removeSetlistItem(
      tenantId,
      user.sub,
      setlistId,
      itemId,
    );
  }

  @Get('rehearsals')
  @RequirePermission('rehearsals:read' satisfies PermissionCode)
  listRehearsals(@TenantId() tenantId: string) {
    return this.worshipService.listRehearsals(tenantId);
  }

  @Post('rehearsals')
  @RequirePermission('rehearsals:create' satisfies PermissionCode)
  createRehearsal(
    @TenantId() tenantId: string,
    @CurrentUser() user: JwtPayload,
    @Body() dto: CreateRehearsalDto,
  ) {
    return this.worshipService.createRehearsal(tenantId, user.sub, dto);
  }
}
