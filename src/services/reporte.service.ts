import { AppDataSource } from '../config/data-source';
import { Reserva } from '../entities/Reserva';
import { MoreThanOrEqual, LessThanOrEqual } from 'typeorm';

export class ReporteService {
  private reservaRepository = AppDataSource.getRepository(Reserva);

  async getOcupacionSemana(semana: string): Promise<any> {
    const startDate = new Date(semana);
    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + 7);

    const ocupacion = await this.reservaRepository
      .createQueryBuilder('reserva')
      .select('reserva.fecha', 'fecha')
      .addSelect('COUNT(reserva.id)', 'total_reservas')
      .where('reserva.fecha >= :startDate', { startDate })
      .andWhere('reserva.fecha < :endDate', { endDate })
      .groupBy('reserva.fecha')
      .orderBy('reserva.fecha', 'ASC')
      .getRawMany();

    return ocupacion;
  }
}
