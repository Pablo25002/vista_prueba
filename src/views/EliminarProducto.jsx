import React from 'react';

const EliminarProducto = () => {
  return (
    <div className="card">
      <div className="card-header">Eliminar Producto</div>
      <div className="card-body">
        <fieldset disabled>
            <div className="row mb-3">
            <div className="col-md-4">
                <label>Codigo *</label>
                <input type="text" className="form-control" defaultValue="PRO001" />
            </div>
            <div className="col-md-4">
                <label>Marca</label>
                <input type="text" className="form-control" defaultValue="Electric" />
            </div>
            <div className="col-md-4">
                <label>Nombre *</label>
                <input type="text" className="form-control" defaultValue="Mouse" />
            </div>
            </div>
            
            <div className="mb-3">
            <label>Descripcion</label>
            <input type="text" className="form-control" defaultValue="Mouse inalambrico" />
            </div>
        </fieldset>

        <button className="btn btn-primary">Eliminar</button>
      </div>
    </div>
  );
};

export default EliminarProducto;