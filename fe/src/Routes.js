import { Switch, Route } from 'react-router-dom';

import Home from './pages/Home';
import SalasPage from './pages/Salas';
import UsuariosPage from './pages/Usuarios';
import ReservasPage from './pages/Reservas';
import StatusPage from './pages/Status';

export default function Routes() {
  return (
    <Switch>
      <Route path="/" exact component={Home} />
      <Route path="/salas" component={SalasPage} />
      <Route path="/usuarios" component={UsuariosPage} />
      <Route path="/reservas" component={ReservasPage} />
      <Route path="/status" component={StatusPage} />
    </Switch>
  );
}
