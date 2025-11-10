import { AppDataSource } from '../config/data-source';
import { Cliente } from '../entities/Cliente';
import { Reserva } from '../entities/Reserva';
import { CreateClienteDto, UpdateClienteDto, UpdatePuntosDto } from '../dto/cliente.dto';

export class ClienteService {
  private clienteRepository = AppDataSource.getRepository(Cliente);
  private reservaRepository = AppDataSource.getRepository(Reserva);

  async createCliente(createClienteDto: CreateClienteDto): Promise<Cliente> {
    const { nombre, email, telefono } = createClienteDto;
    const newCliente = this.clienteRepository.create({ nombre, email, telefono });
    return this.clienteRepository.save(newCliente);
  }

  async getAllClientes(): Promise<Cliente[]> {
    return this.clienteRepository.find();
  }

  async getClienteById(id: string): Promise<Cliente | null> {
    return this.clienteRepository.findOneBy({ id });
  }

  async updateCliente(id: string, updateClienteDto: UpdateClienteDto): Promise<Cliente | null> {
    const cliente = await this.clienteRepository.findOneBy({ id });
    if (!cliente) {
      return null;
    }
    this.clienteRepository.merge(cliente, updateClienteDto);
    return this.clienteRepository.save(cliente);
  }

  async getClienteHistorial(id: string): Promise<Reserva[]> {
    return this.reservaRepository.find({
      where: { cliente: { id } },
      relations: ['mesa'],
    });
  }

  async updatePuntos(id: string, updatePuntosDto: UpdatePuntosDto): Promise<Cliente | null> {
    const cliente = await this.clienteRepository.findOneBy({ id });
    if (!cliente) {
      return null;
    }
    cliente.puntos = updatePuntosDto.puntos;
    return this.clienteRepository.save(cliente);
  }
}
