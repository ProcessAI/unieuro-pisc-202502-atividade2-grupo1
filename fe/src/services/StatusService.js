import HttpClient from './utils/HttpClient';

class StatusService {
  constructor() {
    this.httpClient = new HttpClient('http://localhost:3001');
  }

  async listStatus() {
    return this.httpClient.get('/status');
  }

  createStatus(status) {
    return this.httpClient.post('/status', {
      body: status,
    });
  }

  deleteStatus(id) {
    return this.httpClient.delete(`/status/${id}`);
  }
}

export default new StatusService();
