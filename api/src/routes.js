const { Router } = require('express');

const SalaController = require('./app/controllers/SalaController');
const UsuarioController = require('./app/controllers/UsuarioController');
const ReservaController = require('./app/controllers/ReservaController');
const StatusController = require('./app/controllers/StatusController');

const router = Router();

router.get('/salas', SalaController.index); // Listar todas as salas
router.get('/salas/:id', SalaController.show); // Obter uma sala
router.post('/salas', SalaController.store); // Criar uma nova sala
router.put('/salas/:id', SalaController.update); // Editar uma sala
router.delete('/salas/:id', SalaController.delete); // Deletar uma sala

router.get('/usuarios', UsuarioController.index); // Listar todos os usuários
router.get('/usuarios/:id', UsuarioController.show); // Obter um usuário
router.post('/usuarios', UsuarioController.store); // Criar um novo usuário
router.put('/usuarios/:id', UsuarioController.update); // Editar um usuário
router.delete('/usuarios/:id', UsuarioController.delete); // Deletar um usuário

router.get('/reservas', ReservaController.index); // Listar todas as reservas
router.get('/reservas/:id', ReservaController.show); // Obter uma reserva
router.post('/reservas', ReservaController.store); // Criar uma nova reserva
router.put('/reservas/:id', ReservaController.update); // Editar uma reserva
router.delete('/reservas/:id', ReservaController.delete); // Deletar uma reserva

router.get('/status', StatusController.index); // Listar todos os status
router.get('/status/:id', StatusController.show); // Obter um status
router.post('/status', StatusController.store); // Criar um novo status
router.put('/status/:id', StatusController.update); // Editar um status
router.delete('/status/:id', StatusController.delete); // Deletar um status

module.exports = router;
