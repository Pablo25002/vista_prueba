import React from 'react';
import { Link } from 'react-router-dom';

const ListaProductos = () => {
  return (
    <div>
      <h3>Buscar Producto</h3>
      <div className="card p-3 mb-4">
        <div className="row">
          <div className="col-md-4">
            <label>Codigo</label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-4">
            <label>Nombre</label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-4 d-flex align-items-end">
            <button className="btn btn-primary">Buscar</button>
            <Link to="/productos/crear" className="btn btn-success ms-2">Nuevo</Link>
          </div>
        </div>
      </div>

      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>Codigo</th>
            <th>Nombre</th>
            <th>Marca</th>
            <th>Descripcion</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>PRO001</td>
            <td>Mouse</td>
            <td>Electric</td>
            <td>Mouse inalambrico</td>
            <td>
              <Link to="/productos/editar/1" className="btn btn-sm btn-warning me-1">Ed</Link>
              <Link to="/productos/eliminar/1" className="btn btn-sm btn-danger me-1">El</Link>
              <Link to="/productos/detalle/1" className="btn btn-sm btn-info">Det</Link>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ListaProductos;