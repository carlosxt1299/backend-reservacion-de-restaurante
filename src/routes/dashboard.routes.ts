import { Router } from 'express';
import { DashboardController } from '../controllers/dashboard.controller';
import { authMiddleware, authorizeRoles } from '../middlewares/auth.middleware';

const router = Router();
const dashboardController = new DashboardController();

router.use(authMiddleware);
router.get('/estadisticas', authorizeRoles(['admin', 'empleado']), dashboardController.getDashboardStats.bind(dashboardController));

export default router;
