import { Request, Response } from 'express';
import { ReporteService } from '../services/reporte.service';

export class ReporteController {
  private reporteService: ReporteService;

  constructor() {
    this.reporteService = new ReporteService();
  }

  async getOcupacionSemana(req: Request, res: Response): Promise<Response> {
    try {
      const { semana } = req.query;

      if (!semana || typeof semana !== 'string') {
        return res.status(400).json({ message: 'Invalid or missing "semana" query parameter' });
      }

      const ocupacion = await this.reporteService.getOcupacionSemana(semana);
      return res.status(200).json(ocupacion);
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  }
}
