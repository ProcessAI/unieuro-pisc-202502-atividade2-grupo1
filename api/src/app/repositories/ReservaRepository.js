const db = require('../../database');

class ReservaRepository {
  async findAll() {
    // JOIN para trazer informações úteis das outras tabelas
    const rows = await db.query(`
      SELECT reserva.*, sala.nome AS nome_sala, usuario.nome AS nome_usuario
      FROM reserva
      LEFT JOIN sala ON sala.id_sala = reserva.id_sala
      LEFT JOIN usuario ON usuario.id_usuario = reserva.id_usuario
      ORDER BY reserva.data_inicio DESC
    `);
    return rows;
  }

  async findById(id) {
    const [row] = await db.query('SELECT * FROM reserva WHERE id_reserva = $1', [id]);
    return row;
  }

  // Verifica se existe uma reserva conflitante para uma dada sala e período
  async findOverlapping(id_sala, data_inicio, data_fim, id_reserva_to_ignore = null) {
    // Lógica: uma reserva conflita se (inicio_nova < fim_existente) E (fim_nova > inicio_existente)
    let query = `
        SELECT * FROM reserva
        WHERE id_sala = $1
        AND data_inicio < $3
        AND data_fim > $2
    `;
    const params = [id_sala, data_inicio, data_fim];

    if (id_reserva_to_ignore) {
      query += ' AND id_reserva <> $4';
      params.push(id_reserva_to_ignore);
    }

    const [row] = await db.query(query, params);
    return row;
  }

  async create({
    data_inicio, data_fim, id_sala, id_usuario, id_status,
  }) {
    const [row] = await db.query(`
      INSERT INTO reserva(data_inicio, data_fim, id_sala, id_usuario, id_status)
      VALUES($1, $2, $3, $4, $5)
      RETURNING *
    `, [data_inicio, data_fim, id_sala, id_usuario, id_status]);
    return row;
  }

  async update(id, {
    data_inicio, data_fim, id_sala, id_usuario, id_status,
  }) {
    const [row] = await db.query(`
      UPDATE reserva
      SET data_inicio = $1, data_fim = $2, id_sala = $3, id_usuario = $4, id_status = $5
      WHERE id_reserva = $6
      RETURNING *
    `, [data_inicio, data_fim, id_sala, id_usuario, id_status, id]);
    return row;
  }

  async delete(id) {
    const deleteOp = await db.query('DELETE FROM reserva WHERE id_reserva = $1', [id]);
    return deleteOp;
  }
}

module.exports = new ReservaRepository();
