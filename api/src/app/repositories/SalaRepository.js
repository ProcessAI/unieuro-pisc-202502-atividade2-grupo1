const db = require('../../database');

class SalaRepository {
  async findAll() {
    const rows = await db.query('SELECT * FROM sala ORDER BY nome');
    return rows;
  }

  async findById(id) {
    const [row] = await db.query('SELECT * FROM sala WHERE id_sala = $1', [id]);
    return row;
  }

  async create({ nome, capacidade, id_status }) {
    const [row] = await db.query(`
      INSERT INTO sala(nome, capacidade, id_status)
      VALUES($1, $2, $3)
      RETURNING *
    `, [nome, capacidade, id_status]);
    return row;
  }

  async update(id, { nome, capacidade, id_status }) {
    const [row] = await db.query(`
      UPDATE sala
      SET nome = $1, capacidade = $2, id_status = $3
      WHERE id_sala = $4
      RETURNING *
    `, [nome, capacidade, id_status, id]);
    return row;
  }

  async delete(id) {
    const deleteOp = await db.query('DELETE FROM sala WHERE id_sala = $1', [id]);
    return deleteOp;
  }
}

module.exports = new SalaRepository();
