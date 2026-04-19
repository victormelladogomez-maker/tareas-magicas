function ElementoTarea({ tarea, alEliminar }) {
  return (
    <li className="item-tarea">
      <span>{tarea.texto}</span>
      <button onClick={() => alEliminar(tarea.id)} className="boton-eliminar">
        Eliminar
      </button>
    </li>
  );
}

export default ElementoTarea;