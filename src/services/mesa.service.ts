import { AppDataSource } from '../config/data-source';
import { Mesa } from '../entities/Mesa';
import { Reserva } from '../entities/Reserva';
import { CreateMesaDto, UpdateMesaDto } from '../dto/mesa.dto';
import { Between } from 'typeorm';

export class MesaService {
  private mesaRepository = AppDataSource.getRepository(Mesa);
  private reservaRepository = AppDataSource.getRepository(Reserva);

  async createMesa(createMesaDto: CreateMesaDto): Promise<Mesa> {
    const { numero, capacidad, ubicacion, estado } = createMesaDto;
    const newMesa = this.mesaRepository.create({ numero, capacidad, ubicacion, estado });
    return this.mesaRepository.save(newMesa);
  }

  async getAllMesas(): Promise<Mesa[]> {
    return this.mesaRepository.find();
  }

  async getMesaById(id: string): Promise<Mesa | null> {
    return this.mesaRepository.findOneBy({ id });
  }

  async updateMesa(id: string, updateMesaDto: UpdateMesaDto): Promise<Mesa | null> {
    const mesa = await this.mesaRepository.findOneBy({ id });
    if (!mesa) {
      return null;
    }
    this.mesaRepository.merge(mesa, updateMesaDto);
    return this.mesaRepository.save(mesa);
  }

  async deleteMesa(id: string): Promise<boolean> {
    const result = await this.mesaRepository.delete(id);
    return result.affected === 1;
  }

  async getAvailableMesas(fecha: string, hora: string): Promise<Mesa[]> {
    // Assuming working hours are 12:00 to 23:00
    const [hour] = hora.split(':').map(Number);
    if (hour < 12 || hour > 23) {
      throw new Error('Reservations are only allowed between 12:00 and 23:00');
    }

    const requestedDate = new Date(fecha);

    // Find reservations that overlap with the requested time
    const overlappingReservations = await this.reservaRepository.find({
      where: {
        fecha: requestedDate, // Use the Date object
        hora: hora, // Assuming hora is stored as 'HH:MM' string
        estado: Between('pendiente', 'confirmada'), // Consider only pending or confirmed reservations
      },
      relations: ['mesa'],
    });

    const occupiedMesaIds = overlappingReservations.map(reserva => reserva.mesa.id);

    const availableMesas = await this.mesaRepository
      .createQueryBuilder('mesa')
      .where('mesa.estado = :estado', { estado: 'disponible' })
      .andWhere('mesa.id NOT IN (:...occupiedMesaIds)', { occupiedMesaIds: occupiedMesaIds.length > 0 ? occupiedMesaIds : [''] })
      .getMany();

    return availableMesas;
  }
}
