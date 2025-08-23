const db = require('../../database');

class UsuarioRepository {
  async findAll() {
    const rows = await db.query('SELECT * FROM usuario ORDER BY nome');
    return rows;
  }

  async findById(id) {
    const [row] = await db.query('SELECT * FROM usuario WHERE id_usuario = $1', [id]);
    return row;
  }

  async findByEmail(email) {
    const [row] = await db.query('SELECT * FROM usuario WHERE email = $1', [email]);
    return row;
  }

  async create({
    nome, email, telefone, tipo_usuario,
  }) {
    const [row] = await db.query(`
      INSERT INTO usuario(nome, email, telefone, tipo_usuario)
      VALUES($1, $2, $3, $4)
      RETURNING *
    `, [nome, email, telefone, tipo_usuario || 'comum']);
    return row;
  }

  async update(id, {
    nome, email, telefone, tipo_usuario,
  }) {
    const [row] = await db.query(`
      UPDATE usuario
      SET nome = $1, email = $2, telefone = $3, tipo_usuario = $4
      WHERE id_usuario = $5
      RETURNING *
    `, [nome, email, telefone, tipo_usuario, id]);
    return row;
  }

  async delete(id) {
    const deleteOp = await db.query('DELETE FROM usuario WHERE id_usuario = $1', [id]);
    return deleteOp;
  }
}

module.exports = new UsuarioRepository();
