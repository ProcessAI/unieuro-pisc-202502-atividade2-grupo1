import HttpClient from './utils/HttpClient';

class SalaService {
  constructor() {
    this.httpClient = new HttpClient('http://localhost:3001');
  }

  async listSala() {
    return this.httpClient.get('/salas');
  }

  createSala(sala) {
    return this.httpClient.post('/salas', {
      body: sala,
    });
  }

  deleteSala(id) {
    return this.httpClient.delete(`/salas/${id}`);
  }
}

export default new SalaService();
