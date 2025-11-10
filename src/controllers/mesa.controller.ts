import { Request, Response } from 'express';
import { MesaService } from '../services/mesa.service';
import { CreateMesaDto, UpdateMesaDto, GetAvailableMesaDto } from '../dto/mesa.dto';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';

export class MesaController {
  private mesaService: MesaService;

  constructor() {
    this.mesaService = new MesaService();
  }

  async createMesa(req: Request, res: Response): Promise<Response> {
    try {
      const createMesaDto = plainToClass(CreateMesaDto, req.body);
      const errors = await validate(createMesaDto);

      if (errors.length > 0) {
        return res.status(400).json(errors);
      }

      const newMesa = await this.mesaService.createMesa(createMesaDto);
      return res.status(201).json(newMesa);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  async getAllMesas(req: Request, res: Response): Promise<Response> {
    try {
      const mesas = await this.mesaService.getAllMesas();
      return res.status(200).json(mesas);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }

  async getMesaById(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const mesa = await this.mesaService.getMesaById(id);

      if (!mesa) {
        return res.status(404).json({ message: 'Mesa not found' });
      }
      return res.status(200).json(mesa);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }

  async updateMesa(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const updateMesaDto = plainToClass(UpdateMesaDto, req.body);
      const errors = await validate(updateMesaDto);

      if (errors.length > 0) {
        return res.status(400).json(errors);
      }

      const updatedMesa = await this.mesaService.updateMesa(id, updateMesaDto);

      if (!updatedMesa) {
        return res.status(404).json({ message: 'Mesa not found' });
      }
      return res.status(200).json(updatedMesa);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  async deleteMesa(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const deleted = await this.mesaService.deleteMesa(id);

      if (!deleted) {
        return res.status(404).json({ message: 'Mesa not found' });
      }
      return res.status(200).json({ message: 'Mesa deleted successfully' });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }

  async getAvailableMesas(req: Request, res: Response): Promise<Response> {
    try {
      const { fecha, hora } = req.query;

      const getAvailableMesaDto = plainToClass(GetAvailableMesaDto, { fecha, hora });
      const errors = await validate(getAvailableMesaDto);

      if (errors.length > 0) {
        return res.status(400).json(errors);
      }

      const availableMesas = await this.mesaService.getAvailableMesas(fecha as string, hora as string);
      return res.status(200).json(availableMesas);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }
}
