import { AppDataSource } from '../config/data-source';
import { Reserva } from '../entities/Reserva';
import { Cliente } from '../entities/Cliente';
import { Mesa } from '../entities/Mesa';
import { MoreThanOrEqual, LessThanOrEqual, Between, Raw } from 'typeorm';

export class DashboardService {
  private reservaRepository = AppDataSource.getRepository(Reserva);
  private clienteRepository = AppDataSource.getRepository(Cliente);
  private mesaRepository = AppDataSource.getRepository(Mesa);

  async getDashboardStats(): Promise<any> {
    const today = new Date();
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const startOfWeek = new Date(startOfToday);
    startOfWeek.setDate(startOfWeek.getDate() - today.getDay());
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    // 1. Reservas
    const reservasHoy = await this.reservaRepository.count({
      where: { createdAt: MoreThanOrEqual(startOfToday) },
    });
    const reservasSemana = await this.reservaRepository.count({
        where: { createdAt: MoreThanOrEqual(startOfWeek) },
    });

    // 2. Clientes
    const clientesTotal = await this.clienteRepository.count();
    const clientesNuevos = await this.clienteRepository.count({
        where: { createdAt: MoreThanOrEqual(startOfMonth) },
    });

    // 3. Mesas
    const mesasTotal = await this.mesaRepository.count();
    const mesasDisponibles = await this.mesaRepository.count({
      where: { estado: 'disponible' },
    });

    // 4. Ocupacion
    const ocupacionPromedio = mesasTotal > 0 ? ((mesasTotal - mesasDisponibles) / mesasTotal) * 100 : 0;

    // 5. Reservas por Estado
    const reservasPorEstadoRaw = await this.reservaRepository
        .createQueryBuilder('reserva')
        .select('reserva.estado', 'estado')
        .addSelect('COUNT(reserva.id)', 'count')
        .groupBy('reserva.estado')
        .getRawMany();

    const reservasPorEstado = reservasPorEstadoRaw.reduce((acc, item) => {
        acc[item.estado] = parseInt(item.count, 10);
        return acc;
    }, { pendiente: 0, confirmada: 0, completada: 0, cancelada: 0 });


    // 6. Reservas Recientes
    const reservasRecientes = await this.reservaRepository.find({
        order: { createdAt: 'DESC' },
        take: 5,
        relations: ['cliente', 'mesa'],
    });

    return {
      reservasHoy,
      reservasSemana,
      clientesTotal,
      clientesNuevos,
      mesasDisponibles,
      mesasTotal,
      ocupacionPromedio,
      reservasPorEstado,
      reservasRecientes,
    };
  }
}
