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
}

export default new SalaService();
