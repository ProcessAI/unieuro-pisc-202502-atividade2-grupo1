import HttpClient from './utils/HttpClient';

class StatusService {
  constructor() {
    this.httpClient = new HttpClient('http://localhost:3001');
  }

  async listStatus() {
    return this.httpClient.get('/status');
  }
}

export default new StatusService();
