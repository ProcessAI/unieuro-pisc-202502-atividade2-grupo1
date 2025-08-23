// Importa a função de consulta que criaremos para interagir com o banco de dados
const db = require('../../database');

class StatusRepository {
  // Busca todos os registros de status
  async findAll() {
    const rows = await db.query('SELECT * FROM status ORDER BY codigo');
    return rows;
  }

  // Busca um status pelo seu ID (UUID)
  async findById(id) {
    const [row] = await db.query('SELECT * FROM status WHERE id_status = $1', [id]);
    return row;
  }

  // Busca um status pelo seu código único
  async findByCodigo(codigo) {
    const [row] = await db.query('SELECT * FROM status WHERE codigo = $1', [codigo]);
    return row;
  }

  // Cria um novo status no banco de dados
  async create({ codigo, descricao }) {
    // O "RETURNING *" faz com que o PostgreSQL retorne a linha completa que foi inserida
    const [row] = await db.query(`
      INSERT INTO status(codigo, descricao)
      VALUES($1, $2)
      RETURNING *
    `, [codigo, descricao]);
    return row;
  }

  // Atualiza um status existente
  async update(id, { codigo, descricao }) {
    const [row] = await db.query(`
      UPDATE status
      SET codigo = $1, descricao = $2
      WHERE id_status = $3
      RETURNING *
    `, [codigo, descricao, id]);
    return row;
  }

  // Deleta um status do banco de dados
  async delete(id) {
    // DELETE não retorna linhas, então a resposta será vazia
    const deleteOp = await db.query('DELETE FROM status WHERE id_status = $1', [id]);
    return deleteOp;
  }
}

module.exports = new StatusRepository();
