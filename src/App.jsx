import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

import Login from './views/Login';
import Registro from './views/Registro';
import ListaProductos from './views/ListaProductos';
import CrearProducto from './views/CrearProducto';
import EditarProducto from './views/EditarProducto';
import EliminarProducto from './views/EliminarProducto';
import DetalleProducto from './views/DetalleProducto';



function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-dark bg-dark mb-4 px-3">
        <span className="navbar-brand">App.io</span>
        <div>
          <Link to="/" className="text-white me-3">Login</Link>
          <Link to="/productos" className="text-white">Productos</Link>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/registro" element={<Registro />} />

          <Route path="/productos" element={<ListaProductos />} />
          <Route path="/productos/crear" element={<CrearProducto />} />
          
          <Route path="/productos/editar/:id" element={<EditarProducto />} />
          <Route path="/productos/eliminar/:id" element={<EliminarProducto />} />
          <Route path="/productos/detalle/:id" element={<DetalleProducto />} />
          
          
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;