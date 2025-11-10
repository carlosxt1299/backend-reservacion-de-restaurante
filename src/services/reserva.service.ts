import { AppDataSource } from '../config/data-source';
import { Reserva } from '../entities/Reserva';
import { Cliente } from '../entities/Cliente';
import { Mesa } from '../entities/Mesa';
import { CreateReservaDto, UpdateReservaDto } from '../dto/reserva.dto';
import { In, MoreThanOrEqual, LessThan } from 'typeorm';
import { NotificationService } from './notification.service';

export class ReservaService {
  private reservaRepository = AppDataSource.getRepository(Reserva);
  private clienteRepository = AppDataSource.getRepository(Cliente);
  private mesaRepository = AppDataSource.getRepository(Mesa);
  private notificationService = new NotificationService();

  async createReserva(createReservaDto: CreateReservaDto): Promise<Reserva> {
    const { clienteId, mesaId, fecha, hora, numeroPersonas } = createReservaDto;

    const cliente = await this.clienteRepository.findOneBy({ id: clienteId });
    if (!cliente) {
      throw new Error('Cliente not found');
    }

    const mesa = await this.mesaRepository.findOneBy({ id: mesaId });
    if (!mesa) {
      throw new Error('Mesa not found');
    }

    // Validar capacidad mesa vs personas
    if (numeroPersonas > mesa.capacidad) {
      throw new Error(`Number of people exceeds table capacity (${mesa.capacidad})`);
    }

    // Bloquear reservas fuera horario laboral (12:00-23:00)
    const [hour] = hora.split(':').map(Number);
    if (hour < 12 || hour > 23) {
      throw new Error('Reservations are only allowed between 12:00 and 23:00');
    }

    // No permitir doble reserva misma mesa/hora
    const existingReservation = await this.reservaRepository.findOne({
      where: {
        mesa: { id: mesaId },
        fecha: fecha,
        hora: hora,
        estado: In(['pendiente', 'confirmada']),
      },
    });

    if (existingReservation) {
      throw new Error('Mesa already reserved for this date and time');
    }

    const newReserva = this.reservaRepository.create({
      cliente,
      mesa,
      fecha,
      hora,
      numeroPersonas,
      estado: 'pendiente',
    });

    const savedReserva = await this.reservaRepository.save(newReserva);

    // Sistema de puntos automático (1 punto por reserva)
    cliente.puntos += 1;
    await this.clienteRepository.save(cliente);

    // Send notification
    this.notificationService.sendNotification(`New reservation created for ${cliente.nombre} at table ${mesa.numero}`);

    return savedReserva;
  }

  async getAllReservas(): Promise<Reserva[]> {
    return this.reservaRepository.find({ relations: ['cliente', 'mesa'] });
  }

  async getReservasToday(): Promise<Reserva[]> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    return this.reservaRepository.find({
      where: {
        fecha: MoreThanOrEqual(today) && LessThan(tomorrow),
      },
      relations: ['cliente', 'mesa'],
    });
  }

  async getReservaById(id: string): Promise<Reserva | null> {
    return this.reservaRepository.findOne({ where: { id }, relations: ['cliente', 'mesa'] });
  }

  async updateReserva(id: string, updateReservaDto: UpdateReservaDto): Promise<Reserva | null> {
    const reserva = await this.reservaRepository.findOneBy({ id });
    if (!reserva) {
      return null;
    }

    // Handle potential changes to cliente or mesa
    if (updateReservaDto.clienteId) {
      const cliente = await this.clienteRepository.findOneBy({ id: updateReservaDto.clienteId });
      if (!cliente) throw new Error('Cliente not found');
      reserva.cliente = cliente;
    }
    if (updateReservaDto.mesaId) {
      const mesa = await this.mesaRepository.findOneBy({ id: updateReservaDto.mesaId });
      if (!mesa) throw new Error('Mesa not found');
      reserva.mesa = mesa;
    }

    this.reservaRepository.merge(reserva, updateReservaDto);
    await this.reservaRepository.save(reserva);

    return this.getReservaById(id);
  }

  async cancelReserva(id: string): Promise<Reserva | null> {
    const reserva = await this.reservaRepository.findOneBy({ id });
    if (!reserva) {
      return null;
    }
    reserva.estado = 'cancelada';
    await this.reservaRepository.save(reserva);

    return this.getReservaById(id);
  }

  async confirmReserva(id: string): Promise<Reserva | null> {
    const reserva = await this.reservaRepository.findOneBy({ id });
    if (!reserva) {
      return null;
    }
    reserva.estado = 'confirmada';
    await this.reservaRepository.save(reserva);

    return this.getReservaById(id);
  }
}
