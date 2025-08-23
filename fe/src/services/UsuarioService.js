import HttpClient from './utils/HttpClient';

class UsuarioService {
  constructor() {
    this.httpClient = new HttpClient('http://localhost:3001');
  }

  async listUsuario() {
    return this.httpClient.get('/usuarios');
  }
}

export default new UsuarioService();
