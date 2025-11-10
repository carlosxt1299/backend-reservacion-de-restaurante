import { Router } from 'express';
import { ReservaController } from '../controllers/reserva.controller';
import { authMiddleware, authorizeRoles } from '../middlewares/auth.middleware';

const router = Router();
const reservaController = new ReservaController();

router.use(authMiddleware); // All routes below this will require authentication

router.post('/', authorizeRoles(['admin', 'empleado']), reservaController.createReserva.bind(reservaController));
router.get('/', authorizeRoles(['admin', 'empleado']), reservaController.getAllReservas.bind(reservaController));
router.get('/hoy', authorizeRoles(['admin', 'empleado']), reservaController.getReservasToday.bind(reservaController));
router.get('/:id', authorizeRoles(['admin', 'empleado']), reservaController.getReservaById.bind(reservaController));
router.put('/:id', authorizeRoles(['admin', 'empleado']), reservaController.updateReserva.bind(reservaController));
router.delete('/:id/cancelar', authorizeRoles(['admin', 'empleado']), reservaController.cancelReserva.bind(reservaController));
router.get('/confirmar/:id', authorizeRoles(['admin', 'empleado']), reservaController.confirmReserva.bind(reservaController));

export default router;
