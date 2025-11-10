import { IsUUID, IsDateString, IsString, IsNumber, Min, IsEnum, IsOptional } from 'class-validator';

export class CreateReservaDto {
  @IsUUID()
  clienteId!: string;

  @IsUUID()
  mesaId!: string;

  @IsDateString()
  fecha!: Date;

  @IsString()
  hora!: string;

  @IsNumber()
  @Min(1)
  numeroPersonas!: number;

  @IsOptional()
  @IsEnum(['pendiente', 'confirmada', 'cancelada', 'completada'])
  estado?: 'pendiente' | 'confirmada' | 'cancelada' | 'completada';
}

export class UpdateReservaDto {
  @IsOptional()
  @IsUUID()
  clienteId?: string;

  @IsOptional()
  @IsUUID()
  mesaId?: string;

  @IsOptional()
  @IsDateString()
  fecha?: Date;

  @IsOptional()
  @IsString()
  hora?: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  numeroPersonas?: number;

  @IsOptional()
  @IsEnum(['pendiente', 'confirmada', 'cancelada', 'completada'])
  estado?: 'pendiente' | 'confirmada' | 'cancelada' | 'completada';
}
