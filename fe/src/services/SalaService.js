import HttpClient from './utils/HttpClient';

class SalaService {
  constructor() {
    this.httpClient = new HttpClient('http://localhost:3001');
  }

  async listSala() {
    return this.httpClient.get('/salas');
  }
}

export default new SalaService();
