const SalaRepository = require('../repositories/SalaRepository');
const StatusRepository = require('../repositories/StatusRepository');
const isValidUUID = require('../utils/isValidUUID');

class SalaController {
  async index(request, response) {
    const salas = await SalaRepository.findAll();
    response.json(salas);
  }

  async show(request, response) {
    const { id } = request.params;
    if (!isValidUUID(id)) {
      return response.status(400).json({ error: 'ID de sala inválido.' });
    }
    const sala = await SalaRepository.findById(id);
    if (!sala) {
      return response.status(404).json({ error: 'Sala não encontrada.' });
    }
    response.json(sala);
  }

  async store(request, response) {
    const { nome, capacidade, id_status } = request.body;

    if (!nome) {
      return response.status(400).json({ error: 'O nome é obrigatório.' });
    }
    if (!id_status) {
      return response.status(400).json({ error: 'O status é obrigatório.' });
    }
    if (!isValidUUID(id_status)) {
      return response.status(400).json({ error: 'ID de status inválido.' });
    }
    const statusExists = await StatusRepository.findById(id_status);
    if (!statusExists) {
      return response.status(400).json({ error: 'Status não encontrado.' });
    }

    const sala = await SalaRepository.create({ nome, capacidade, id_status });
    response.status(201).json(sala);
  }

  async update(request, response) {
    const { id } = request.params;
    const { nome, capacidade, id_status } = request.body;

    if (!isValidUUID(id)) {
      return response.status(400).json({ error: 'ID de sala inválido.' });
    }

    if (!nome) {
      return response.status(400).json({ error: 'O nome é obrigatório.' });
    }
    if (!id_status) {
      return response.status(400).json({ error: 'O status é obrigatório.' });
    }
    if (!isValidUUID(id_status)) {
      return response.status(400).json({ error: 'ID de status inválido.' });
    }

    const salaExists = await SalaRepository.findById(id);
    if (!salaExists) {
      return response.status(404).json({ error: 'Sala não encontrada.' });
    }
    const statusExists = await StatusRepository.findById(id_status);
    if (!statusExists) {
      return response.status(400).json({ error: 'Status não encontrado.' });
    }

    const sala = await SalaRepository.update(id, { nome, capacidade, id_status });
    response.json(sala);
  }

  async delete(request, response) {
    const { id } = request.params;
    if (!isValidUUID(id)) {
      return response.status(400).json({ error: 'ID de sala inválido.' });
    }
    await SalaRepository.delete(id);
    response.sendStatus(204);
  }
}

module.exports = new SalaController();
