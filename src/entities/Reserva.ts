import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Cliente } from './Cliente';
import { Mesa } from './Mesa';

@Entity()
export class Reserva {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => Cliente, cliente => cliente.reservas)
  @JoinColumn({ name: 'clienteId' })
  cliente!: Cliente;

  @Column()
  clienteId!: string; // Foreign key

  @ManyToOne(() => Mesa, mesa => mesa.reservas)
  @JoinColumn({ name: 'mesaId' })
  mesa!: Mesa;

  @Column()
  mesaId!: string; // Foreign key

  @Column({ type: 'date' })
  fecha!: Date;

  @Column({ type: 'time' })
  hora!: string;

  @Column()
  numeroPersonas!: number;

  @Column({ type: 'enum', enum: ['pendiente', 'confirmada', 'cancelada', 'completada'], default: 'pendiente' })
  estado!: 'pendiente' | 'confirmada' | 'cancelada' | 'completada';

  @CreateDateColumn()
  createdAt!: Date;
}
