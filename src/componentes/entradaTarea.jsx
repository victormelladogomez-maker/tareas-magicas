import { useState } from 'react';

function EntradaTarea({ alAgregar }) {
  const [valor, setValor] = useState('');

  const manejarEnvio = (e) => {
    e.preventDefault();
    alAgregar(valor);
    setValor('');
  };

  return (
    <form className="formulario-entrada" onSubmit={manejarEnvio}>
      <input 
        type="text" 
        placeholder="Escribe una nueva tarea..." 
        value={valor}
        onChange={(e) => setValor(e.target.value)}
      />
      <button type="submit">Agregar</button>
    </form>
  );
}

export default EntradaTarea;