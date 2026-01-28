import React from 'react';

const EditarProducto = () => {
  return (
    <div className="card">
      <div className="card-header">editar Producto</div>
      <div className="card-body">
        <div className="row mb-3">
          <div className="col-md-4">
            <label>Codigo *</label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-4">
            <label>Marca</label>
            <input type="text" className="form-control" />
          </div>
          <div className="col-md-4">
            <label>Nombre *</label>
            <input type="text" className="form-control" />
          </div>
        </div>
        
        <div className="mb-3">
          <label>Descripcion</label>
          <input type="text" className="form-control" />
        </div>

        <button className="btn btn-primary">guardar</button>
      </div>
    </div>
  );
};

export default EditarProducto;