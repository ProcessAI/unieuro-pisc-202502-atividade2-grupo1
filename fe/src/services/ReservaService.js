import HttpClient from './utils/HttpClient';

class ReservaService {
  constructor() {
    this.httpClient = new HttpClient('http://localhost:3001');
  }

  async listReserva() {
    return this.httpClient.get('/reservas');
  }

  createReserva(reserva) {
    return this.httpClient.post('/reservas', {
      body: reserva,
    });
  }
}

export default new ReservaService();
