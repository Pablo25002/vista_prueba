import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <div className="card shadow-sm" style={{ width: '400px' }}>
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Iniciar Sesión</h5>
        </div>
        <div className="card-body">
          <form>
            <div className="mb-3">
              <label className="form-label">Email *</label>
              <input 
                type="email" 
                className="form-control" 
                placeholder="nombre@ejemplo.com"
              />
            </div>
            
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input 
                type="password" 
                className="form-control" 
                placeholder="*******"
              />
            </div>

            <div className="d-grid gap-2">
              <button type="button" className="btn btn-primary">
                Iniciar Sesión
              </button>
            </div>
          </form>
          
          <hr />
          
          <div className="text-center">
            <span>¿No tienes cuenta? </span>
            <Link to="/registro" className="text-decoration-none">
              Registrar
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;