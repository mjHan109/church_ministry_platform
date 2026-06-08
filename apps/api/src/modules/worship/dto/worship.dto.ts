import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import {
  IsDateString,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Min,
  MinLength,
} from 'class-validator';

export class CreateSongDto {
  @ApiProperty()
  @IsString()
  @MinLength(1)
  title!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  artist?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  key?: string;

  @ApiPropertyOptional()
  @IsOptional()
  chords?: Record<string, unknown>;
}

export class UpdateSongDto extends PartialType(CreateSongDto) {}

export class CreateSetlistDto {
  @ApiProperty()
  @IsUUID()
  departmentId!: string;

  @ApiProperty({ example: '2026-06-08' })
  @IsDateString()
  serviceDate!: string;

  @ApiPropertyOptional({ enum: ['draft', 'published'] })
  @IsOptional()
  @IsString()
  status?: 'draft' | 'published';
}

export class UpdateSetlistDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsDateString()
  serviceDate?: string;

  @ApiPropertyOptional({ enum: ['draft', 'published'] })
  @IsOptional()
  @IsString()
  status?: 'draft' | 'published';
}

export class AddSetlistItemDto {
  @ApiProperty()
  @IsUUID()
  songId!: string;

  @ApiProperty()
  @IsInt()
  @Min(0)
  orderIndex!: number;
}

export class ReorderSetlistItemsDto {
  @ApiProperty({ type: [String] })
  @IsUUID('4', { each: true })
  itemIds!: string[];
}

export class CreateRehearsalDto {
  @ApiProperty()
  @IsUUID()
  setlistId!: string;

  @ApiProperty()
  @IsDateString()
  scheduledAt!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;
}
