import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Reserva } from './Reserva';

@Entity()
export class Cliente {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  nombre!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  telefono!: string;

  @Column({ default: 0 })
  puntos!: number;

  @CreateDateColumn()
  createdAt!: Date;

  @OneToMany(() => Reserva, reserva => reserva.cliente)
  reservas!: Reserva[];
}
