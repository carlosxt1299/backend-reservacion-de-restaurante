import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { Usuario } from '../entities/Usuario';
import { Mesa } from '../entities/Mesa';
import { Cliente } from '../entities/Cliente';
import { Reserva } from '../entities/Reserva';

config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  synchronize: true, // Set to false in production
  logging: false,
  entities: [Usuario, Mesa, Cliente, Reserva],
  migrations: [],
  subscribers: [],
});
