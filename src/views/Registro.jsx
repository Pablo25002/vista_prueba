import React from 'react';

const Registro = () => {
  return (
    <div className="card mx-auto" style={{ maxWidth: '600px' }}>
      <div className="card-header">Crear Usuario</div>
      <div className="card-body">
        <form>
          <div className="row mb-3">
            <div className="col">
              <label>Nombre *</label>
              <input type="text" className="form-control" />
            </div>
            <div className="col">
              <label>Apellido *</label>
              <input type="text" className="form-control" />
            </div>
          </div>
          
          <div className="row mb-3">
            <div className="col">
              <label>Email *</label>
              <input type="email" className="form-control" />
            </div>
            <div className="col">
              <label>DUI</label>
              <input type="text" className="form-control" />
            </div>
          </div>

          <div className="mb-3">
            <label>Password *</label>
            <input type="password" className="form-control" placeholder="*******" />
          </div>

          <button type="button" className="btn btn-primary">Crear</button>
        </form>
      </div>
    </div>
  );
};

export default Registro;