import { IsString, IsEmail, IsOptional, IsNumber, Min } from 'class-validator';

export class CreateClienteDto {
  @IsString()
  nombre!: string;

  @IsEmail()
  email!: string;

  @IsString()
  telefono!: string;
}

export class UpdateClienteDto {
  @IsOptional()
  @IsString()
  nombre?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  telefono?: string;
}

export class UpdatePuntosDto {
    @IsNumber()
    @Min(0)
    puntos!: number;
}
