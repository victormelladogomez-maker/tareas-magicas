import { useState } from 'react'
import './App.css'
import EntradaTarea from './componentes/EntradaTarea'
import ElementoTarea from './componentes/ElementoTarea'

function App() {
  const [tareas, setTareas] = useState([]);

  // Función para agregar una nueva tarea
  const agregarTarea = (texto) => {
    if (texto.trim()) {
      const nuevaTarea = {
        id: Date.now(),
        texto: texto
      };
      setTareas([...tareas, nuevaTarea]);
    }
  };

  // Función para eliminar una tarea (Requisito: Interactividad)
  const eliminarTarea = (id) => {
    const tareasFiltradas = tareas.filter(tarea => tarea.id !== id);
    setTareas(tareasFiltradas);
  };

  return (
    <main className="contenedor-principal">
      <header>
        <h1>Mis Tareas Mágicas</h1>
      </header>
      
      <EntradaTarea alAgregar={agregarTarea} />

      <section className="seccion-lista">
        {tareas.length > 0 ? (
          <ul className="lista-tareas">
            {tareas.map(tarea => (
              <ElementoTarea 
                key={tarea.id} 
                tarea={tarea} 
                alEliminar={eliminarTarea} 
              />
            ))}
          </ul>
        ) : (
          <p>No hay tareas mágicas pendientes. ¡Crea una tarea mágica!</p>
        )}
      </section>
    </main>
  )
}

export default App