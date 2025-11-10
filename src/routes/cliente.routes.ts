import { Router } from 'express';
import { ClienteController } from '../controllers/cliente.controller';
import { authMiddleware, authorizeRoles } from '../middlewares/auth.middleware';

const router = Router();
const clienteController = new ClienteController();

router.use(authMiddleware); // All routes below this will require authentication

router.post('/', authorizeRoles(['admin', 'empleado']), clienteController.createCliente.bind(clienteController));
router.get('/', authorizeRoles(['admin', 'empleado']), clienteController.getAllClientes.bind(clienteController));
router.get('/:id', authorizeRoles(['admin', 'empleado']), clienteController.getClienteById.bind(clienteController));
router.put('/:id', authorizeRoles(['admin', 'empleado']), clienteController.updateCliente.bind(clienteController));
router.get('/:id/historial', authorizeRoles(['admin', 'empleado']), clienteController.getClienteHistorial.bind(clienteController));
router.put('/:id/puntos', authorizeRoles(['admin', 'empleado']), clienteController.updatePuntos.bind(clienteController));

export default router;
