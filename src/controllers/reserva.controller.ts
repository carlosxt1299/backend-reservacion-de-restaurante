import { Request, Response } from 'express';
import { ReservaService } from '../services/reserva.service';
import { CreateReservaDto, UpdateReservaDto } from '../dto/reserva.dto';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';

export class ReservaController {
  private reservaService: ReservaService;

  constructor() {
    this.reservaService = new ReservaService();
  }

  async createReserva(req: Request, res: Response): Promise<Response> {
    try {
      const createReservaDto = plainToClass(CreateReservaDto, req.body);
      const errors = await validate(createReservaDto);

      if (errors.length > 0) {
        return res.status(400).json(errors);
      }

      const newReserva = await this.reservaService.createReserva(createReservaDto);
      return res.status(201).json(newReserva);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  async getAllReservas(req: Request, res: Response): Promise<Response> {
    try {
      const reservas = await this.reservaService.getAllReservas();
      return res.status(200).json(reservas);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }

  async getReservasToday(req: Request, res: Response): Promise<Response> {
    try {
      const reservas = await this.reservaService.getReservasToday();
      return res.status(200).json(reservas);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }

  async getReservaById(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const reserva = await this.reservaService.getReservaById(id);

      if (!reserva) {
        return res.status(404).json({ message: 'Reserva not found' });
      }
      return res.status(200).json(reserva);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }

  async updateReserva(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const updateReservaDto = plainToClass(UpdateReservaDto, req.body);
      const errors = await validate(updateReservaDto);

      if (errors.length > 0) {
        return res.status(400).json(errors);
      }

      const updatedReserva = await this.reservaService.updateReserva(id, updateReservaDto);

      if (!updatedReserva) {
        return res.status(404).json({ message: 'Reserva not found' });
      }
      return res.status(200).json(updatedReserva);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  async cancelReserva(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const canceledReserva = await this.reservaService.cancelReserva(id);

      if (!canceledReserva) {
        return res.status(404).json({ message: 'Reserva not found' });
      }
      return res.status(200).json({ message: 'Reserva canceled successfully', reserva: canceledReserva });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }

  async confirmReserva(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const confirmedReserva = await this.reservaService.confirmReserva(id);

      if (!confirmedReserva) {
        return res.status(404).json({ message: 'Reserva not found' });
      }
      return res.status(200).json({ message: 'Reserva confirmed successfully', reserva: confirmedReserva });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }
}
