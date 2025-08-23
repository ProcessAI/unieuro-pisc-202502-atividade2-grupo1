const UsuarioRepository = require('../repositories/UsuarioRepository');
const isValidUUID = require('../utils/isValidUUID');

class UsuarioController {
  async index(request, response) {
    const usuarios = await UsuarioRepository.findAll();
    response.json(usuarios);
  }

  async show(request, response) {
    const { id } = request.params;

    if (!isValidUUID(id)) {
      return response.status(400).json({ error: 'ID de usuário inválido.' });
    }

    const usuario = await UsuarioRepository.findById(id);

    if (!usuario) {
      return response.status(404).json({ error: 'Usuário não encontrado.' });
    }

    response.json(usuario);
  }

  async store(request, response) {
    const {
      nome, email, telefone, tipo_usuario,
    } = request.body;

    if (!nome) {
      return response.status(400).json({ error: 'O nome é obrigatório.' });
    }
    if (!email) {
      return response.status(400).json({ error: 'O email é obrigatório.' });
    }

    const emailExists = await UsuarioRepository.findByEmail(email);
    if (emailExists) {
      return response.status(400).json({ error: 'Este e-mail já está em uso.' });
    }

    const usuario = await UsuarioRepository.create({
      nome, email, telefone, tipo_usuario,
    });
    response.status(201).json(usuario);
  }

  async update(request, response) {
    const { id } = request.params;
    const {
      nome, email, telefone, tipo_usuario,
    } = request.body;

    if (!isValidUUID(id)) {
      return response.status(400).json({ error: 'ID de usuário inválido.' });
    }

    if (!nome) {
      return response.status(400).json({ error: 'O nome é obrigatório.' });
    }
    if (!email) {
      return response.status(400).json({ error: 'O email é obrigatório.' });
    }

    const userExists = await UsuarioRepository.findById(id);
    if (!userExists) {
      return response.status(404).json({ error: 'Usuário não encontrado.' });
    }

    const emailExists = await UsuarioRepository.findByEmail(email);
    if (emailExists && emailExists.id_usuario !== id) {
      return response.status(400).json({ error: 'Este e-mail já está em uso.' });
    }

    const usuario = await UsuarioRepository.update(id, {
      nome, email, telefone, tipo_usuario,
    });
    response.json(usuario);
  }

  async delete(request, response) {
    const { id } = request.params;

    if (!isValidUUID(id)) {
      return response.status(400).json({ error: 'ID de usuário inválido.' });
    }

    await UsuarioRepository.delete(id);
    response.sendStatus(204);
  }
}

module.exports = new UsuarioController();
