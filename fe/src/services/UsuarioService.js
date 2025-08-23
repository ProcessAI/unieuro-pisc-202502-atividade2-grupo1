import HttpClient from './utils/HttpClient';

class UsuarioService {
  constructor() {
    this.httpClient = new HttpClient('http://localhost:3001');
  }

  async listUsuario() {
    return this.httpClient.get('/usuarios');
  }

  createUsuario(usuario) {
    return this.httpClient.post('/usuarios', {
      body: usuario,
    });
  }

  deleteUsuario(id) {
    return this.httpClient.delete(`/usuarios/${id}`);
  }
}

export default new UsuarioService();
