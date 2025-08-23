const StatusRepository = require('../repositories/StatusRepository');
const isValidUUID = require('../utils/isValidUUID');

class StatusController {
  // Listar todos os registros
  async index(request, response) {
    const status = await StatusRepository.findAll();
    response.json(status);
  }

  // Obter um registro
  async show(request, response) {
    const { id } = request.params;

    if (!isValidUUID(id)) {
      return response.status(400).json({ error: 'ID de status inválido.' });
    }

    const status = await StatusRepository.findById(id);

    if (!status) {
      return response.status(404).json({ error: 'Status não encontrado.' });
    }

    response.json(status);
  }

  // Criar um novo registro
  async store(request, response) {
    const { codigo, descricao } = request.body;

    if (!codigo) {
      return response.status(400).json({ error: 'O código é obrigatório.' });
    }

    if (!descricao) {
      return response.status(400).json({ error: 'A descrição é obrigatória.' });
    }

    const statusExists = await StatusRepository.findByCodigo(codigo);
    if (statusExists) {
      return response.status(400).json({ error: 'Este código já está em uso.' });
    }

    const status = await StatusRepository.create({ codigo, descricao });
    response.status(201).json(status);
  }

  // Editar um registro
  async update(request, response) {
    const { id } = request.params;
    const { codigo, descricao } = request.body;

    if (!isValidUUID(id)) {
      return response.status(400).json({ error: 'ID de status inválido.' });
    }

    if (!codigo) {
      return response.status(400).json({ error: 'O código é obrigatório.' });
    }

    if (!descricao) {
      return response.status(400).json({ error: 'A descrição é obrigatória.' });
    }

    const statusExists = await StatusRepository.findById(id);
    if (!statusExists) {
      return response.status(404).json({ error: 'Status não encontrado.' });
    }

    const statusByCodigo = await StatusRepository.findByCodigo(codigo);
    // Verifica se o código já existe em OUTRO registro
    if (statusByCodigo && statusByCodigo.id_status !== id) {
      return response.status(400).json({ error: 'Este código já está em uso.' });
    }

    const status = await StatusRepository.update(id, { codigo, descricao });
    response.json(status);
  }

  // Deletar um registro
  async delete(request, response) {
    const { id } = request.params;

    if (!isValidUUID(id)) {
      return response.status(400).json({ error: 'ID de status inválido.' });
    }

    await StatusRepository.delete(id);
    // 204 - No Content (sucesso, sem corpo na resposta)
    response.sendStatus(204);
  }
}

// Exporta uma instância da classe
module.exports = new StatusController();
