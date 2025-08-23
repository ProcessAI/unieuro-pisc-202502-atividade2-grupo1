import HttpClient from './utils/HttpClient';

class ReservaService {
  constructor() {
    this.httpClient = new HttpClient('http://localhost:3001');
  }

  async listReserva() {
    return this.httpClient.get('/reservas');
  }
}

export default new ReservaService();
