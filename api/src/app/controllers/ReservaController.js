const ReservaRepository = require('../repositories/ReservaRepository');
const UsuarioRepository = require('../repositories/UsuarioRepository');
const SalaRepository = require('../repositories/SalaRepository');
const StatusRepository = require('../repositories/StatusRepository');
const isValidUUID = require('../utils/isValidUUID');

class ReservaController {
  async index(request, response) {
    const reservas = await ReservaRepository.findAll();
    response.json(reservas);
  }

  async show(request, response) {
    const { id } = request.params;
    if (!isValidUUID(id)) {
      return response.status(400).json({ error: 'ID de reserva inválido.' });
    }
    const reserva = await ReservaRepository.findById(id);
    if (!reserva) {
      return response.status(404).json({ error: 'Reserva não encontrada.' });
    }
    response.json(reserva);
  }

  async store(request, response) {
    const {
      data_inicio, data_fim, id_sala, id_usuario, id_status,
    } = request.body;

    // Validações básicas
    if (!data_inicio || !data_fim || !id_sala || !id_usuario || !id_status) {
      return response.status(400).json({ error: 'Todos os campos são obrigatórios.' });
    }
    if (!isValidUUID(id_sala) || !isValidUUID(id_usuario) || !isValidUUID(id_status)) {
      return response.status(400).json({ error: 'IDs inválidos fornecidos.' });
    }

    // Valida se as entidades referenciadas existem
    const salaExists = await SalaRepository.findById(id_sala);
    if (!salaExists) return response.status(400).json({ error: 'Sala não encontrada.' });

    const usuarioExists = await UsuarioRepository.findById(id_usuario);
    if (!usuarioExists) return response.status(400).json({ error: 'Usuário não encontrado.' });

    const statusExists = await StatusRepository.findById(id_status);
    if (!statusExists) return response.status(400).json({ error: 'Status não encontrado.' });

    // eslint-disable-next-line max-len
    const overlappingReserva = await ReservaRepository.findOverlapping(id_sala, data_inicio, data_fim);
    if (overlappingReserva) {
      return response.status(400).json({ error: 'Já existe uma reserva para esta sala neste horário.' });
    }

    const reserva = await ReservaRepository.create({
      data_inicio, data_fim, id_sala, id_usuario, id_status,
    });
    response.status(201).json(reserva);
  }

  async update(request, response) {
    const { id } = request.params;
    const {
      data_inicio, data_fim, id_sala, id_usuario, id_status,
    } = request.body;

    if (!isValidUUID(id)) {
      return response.status(400).json({ error: 'ID de reserva inválido.' });
    }

    // Validações e verificações de existência (similar ao store)
    const reservaExists = await ReservaRepository.findById(id);
    if (!reservaExists) {
      return response.status(404).json({ error: 'Reserva não encontrada.' });
    }

    // eslint-disable-next-line max-len
    const overlappingReserva = await ReservaRepository.findOverlapping(id_sala, data_inicio, data_fim, id);
    if (overlappingReserva) {
      return response.status(400).json({ error: 'Já existe uma reserva para esta sala neste horário.' });
    }

    const reserva = await ReservaRepository.update(id, {
      data_inicio, data_fim, id_sala, id_usuario, id_status,
    });
    response.json(reserva);
  }

  async delete(request, response) {
    const { id } = request.params;
    if (!isValidUUID(id)) {
      return response.status(400).json({ error: 'ID de reserva inválido.' });
    }
    await ReservaRepository.delete(id);
    response.sendStatus(204);
  }
}

module.exports = new ReservaController();
