import { Router } from 'express';
import { MesaController } from '../controllers/mesa.controller';
import { authMiddleware, authorizeRoles } from '../middlewares/auth.middleware';

const router = Router();
const mesaController = new MesaController();

// Public route to get available mesas
router.get('/disponibles', mesaController.getAvailableMesas.bind(mesaController));

// Routes requiring authentication and authorization
router.use(authMiddleware); // All routes below this will require authentication

router.post('/', authorizeRoles(['admin', 'empleado']), mesaController.createMesa.bind(mesaController));
router.get('/', authorizeRoles(['admin', 'empleado']), mesaController.getAllMesas.bind(mesaController));
router.get('/:id', authorizeRoles(['admin', 'empleado']), mesaController.getMesaById.bind(mesaController));
router.put('/:id', authorizeRoles(['admin', 'empleado']), mesaController.updateMesa.bind(mesaController));
router.delete('/:id', authorizeRoles(['admin']), mesaController.deleteMesa.bind(mesaController)); // Only admin can delete

export default router;
