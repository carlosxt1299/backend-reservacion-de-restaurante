import { IsNumber, IsEnum, IsOptional, IsUUID, Min, IsDateString, IsString } from 'class-validator';

export class CreateMesaDto {
  @IsNumber()
  @Min(1)
  numero!: number;

  @IsNumber()
  @Min(1)
  capacidad!: number;

  @IsEnum(['interior', 'terraza', 'vip'])
  ubicacion!: 'interior' | 'terraza' | 'vip';

  @IsOptional()
  @IsEnum(['disponible', 'ocupada', 'mantenimiento'])
  estado?: 'disponible' | 'ocupada' | 'mantenimiento';
}

export class UpdateMesaDto {
  @IsOptional()
  @IsNumber()
  @Min(1)
  numero?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  capacidad?: number;

  @IsOptional()
  @IsEnum(['interior', 'terraza', 'vip'])
  ubicacion?: 'interior' | 'terraza' | 'vip';

  @IsOptional()
  @IsEnum(['disponible', 'ocupada', 'mantenimiento'])
  estado?: 'disponible' | 'ocupada' | 'mantenimiento';
}

export class GetAvailableMesaDto {
  @IsDateString()
  fecha!: string;

  @IsString()
  hora!: string;
}
