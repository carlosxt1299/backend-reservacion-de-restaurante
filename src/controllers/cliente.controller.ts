import { Request, Response } from 'express';
import { ClienteService } from '../services/cliente.service';
import { CreateClienteDto, UpdateClienteDto, UpdatePuntosDto } from '../dto/cliente.dto';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';

export class ClienteController {
  private clienteService: ClienteService;

  constructor() {
    this.clienteService = new ClienteService();
  }

  async createCliente(req: Request, res: Response): Promise<Response> {
    try {
      const createClienteDto = plainToClass(CreateClienteDto, req.body);
      const errors = await validate(createClienteDto);

      if (errors.length > 0) {
        return res.status(400).json(errors);
      }

      const newCliente = await this.clienteService.createCliente(createClienteDto);
      return res.status(201).json(newCliente);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  async getAllClientes(req: Request, res: Response): Promise<Response> {
    try {
      const clientes = await this.clienteService.getAllClientes();
      return res.status(200).json(clientes);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }

  async getClienteById(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const cliente = await this.clienteService.getClienteById(id);

      if (!cliente) {
        return res.status(404).json({ message: 'Cliente not found' });
      }
      return res.status(200).json(cliente);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }

  async updateCliente(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const updateClienteDto = plainToClass(UpdateClienteDto, req.body);
      const errors = await validate(updateClienteDto);

      if (errors.length > 0) {
        return res.status(400).json(errors);
      }

      const updatedCliente = await this.clienteService.updateCliente(id, updateClienteDto);

      if (!updatedCliente) {
        return res.status(404).json({ message: 'Cliente not found' });
      }
      return res.status(200).json(updatedCliente);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  async getClienteHistorial(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const historial = await this.clienteService.getClienteHistorial(id);
      return res.status(200).json(historial);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }

  async updatePuntos(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const updatePuntosDto = plainToClass(UpdatePuntosDto, req.body);
      const errors = await validate(updatePuntosDto);

      if (errors.length > 0) {
        return res.status(400).json(errors);
      }

      const updatedCliente = await this.clienteService.updatePuntos(id, updatePuntosDto);

      if (!updatedCliente) {
        return res.status(404).json({ message: 'Cliente not found' });
      }
      return res.status(200).json(updatedCliente);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }
}
