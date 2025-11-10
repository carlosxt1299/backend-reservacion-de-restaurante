import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Reserva } from './Reserva';

@Entity()
export class Mesa {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  numero!: number;

  @Column()
  capacidad!: number;

  @Column({ type: 'enum', enum: ['interior', 'terraza', 'vip'], default: 'interior' })
  ubicacion!: 'interior' | 'terraza' | 'vip';

  @Column({ type: 'enum', enum: ['disponible', 'ocupada', 'mantenimiento'], default: 'disponible' })
  estado!: 'disponible' | 'ocupada' | 'mantenimiento';

  @CreateDateColumn()
  createdAt!: Date;

  @OneToMany(() => Reserva, reserva => reserva.mesa)
  reservas!: Reserva[];
}
