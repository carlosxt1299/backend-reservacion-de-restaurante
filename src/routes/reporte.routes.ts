import { Router } from 'express';
import { ReporteController } from '../controllers/reporte.controller';
import { authMiddleware, authorizeRoles } from '../middlewares/auth.middleware';

const router = Router();
const reporteController = new ReporteController();

router.use(authMiddleware);
router.get('/ocupacion', authorizeRoles(['admin']), reporteController.getOcupacionSemana.bind(reporteController));

export default router;
