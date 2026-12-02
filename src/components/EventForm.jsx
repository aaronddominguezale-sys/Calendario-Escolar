import { useState } from "react";
import {
  X,
  CalendarDays,
  Clock,
  FileText,
  Palette,
} from "lucide-react";

const coloresDisponibles = [
  "#EF4444",
  "#F97316",
  "#F59E0B",
  "#84CC16",
  "#10B981",
  "#14B8A6",
  "#06B6D4",
  "#3B82F6",
  "#6366F1",
  "#8B5CF6",
  "#D946EF",
  "#EC4899",
  "#64748B",
  "#1E293B",
];

function EventForm({
  guardarEvento,
  cerrar,
  eventoEditar,
}) {
  const [titulo, setTitulo] = useState(
    eventoEditar?.titulo || ""
  );

  const [fecha, setFecha] = useState(
    eventoEditar?.fecha || ""
  );

  const [hora, setHora] = useState(
    eventoEditar?.hora || ""
  );

  const [tipo, setTipo] = useState(
    eventoEditar?.tipo || "tarea"
  );

  const [descripcion, setDescripcion] = useState(
    eventoEditar?.descripcion || ""
  );

  const [color, setColor] = useState(
    eventoEditar?.color || "#6366F1"
  );

  function manejarEnvio(e) {
    e.preventDefault();

    if (!titulo.trim() || !fecha) {
      return;
    }

    guardarEvento({
      id: eventoEditar?.id,
      titulo: titulo.trim(),
      fecha,
      hora,
      tipo,
      descripcion: descripcion.trim(),
      color,
    });
  }

  return (
    <div
      className="modal-overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          cerrar();
        }
      }}
    >
      <div className="modal">

        <div className="modal-header">

          <div>
            <span className="section-label">
              <CalendarDays size={16} />
              AGENDA ESCOLAR
            </span>

            <h2>
              {eventoEditar
                ? "Editar evento"
                : "Nuevo evento"}
            </h2>

            <p>
              Registra una actividad de tu calendario.
            </p>
          </div>

          <button
            type="button"
            className="icon-button"
            onClick={cerrar}
            aria-label="Cerrar formulario"
          >
            <X size={21} />
          </button>

        </div>

        <form
          className="event-form"
          onSubmit={manejarEnvio}
        >

          <div className="form-group">

            <label htmlFor="titulo">
              Nombre del evento
            </label>

            <input
              id="titulo"
              type="text"
              placeholder="Ej. Examen de matemáticas"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              maxLength={100}
              required
              autoFocus
            />

          </div>

          <div className="form-row">

            <div className="form-group">

              <label htmlFor="fecha">
                Fecha
              </label>

              <input
                id="fecha"
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                required
              />

            </div>

            <div className="form-group">

              <label htmlFor="hora">
                <Clock size={15} />
                Hora
              </label>

              <input
                id="hora"
                type="time"
                value={hora}
                onChange={(e) => setHora(e.target.value)}
              />

            </div>

          </div>

          <div className="form-group">

            <label htmlFor="tipo">
              Tipo de actividad
            </label>

            <select
              id="tipo"
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
            >

              <option value="tarea">Tarea</option>
              <option value="examen">Examen</option>
              <option value="clase">Clase</option>
              <option value="evento">Evento escolar</option>

            </select>

          </div>

          {/* Selector de color */}

          <div className="form-group">

            <label>
              <Palette size={15} />
              Color del evento
            </label>

            <div className="color-picker-container">

              <div className="color-palette">

                {coloresDisponibles.map((colorDisponible) => (
                  <button
                    key={colorDisponible}
                    type="button"
                    className={`color-option ${
                      color === colorDisponible ? "active" : ""
                    }`}
                    style={{
                      backgroundColor: colorDisponible,
                    }}
                    onClick={() => setColor(colorDisponible)}
                    aria-label={`Seleccionar color ${colorDisponible}`}
                    aria-pressed={color === colorDisponible}
                  />
                ))}

              </div>

              <div className="custom-color">

                <label htmlFor="color-personalizado">
                  Color personalizado
                </label>

                <div className="custom-color-input">

                  <input
                    id="color-personalizado"
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                  />

                  <input
                    type="text"
                    value={color.toUpperCase()}
                    onChange={(e) => {
                      const nuevoColor = e.target.value;

                      if (/^#[0-9A-Fa-f]{6}$/.test(nuevoColor)) {
                        setColor(nuevoColor);
                      }
                    }}
                    maxLength={7}
                    aria-label="Código hexadecimal del color"
                  />

                </div>

              </div>

            </div>

          </div>

          <div className="form-group">

            <label htmlFor="descripcion">
              <FileText size={15} />
              Descripción
            </label>

            <textarea
              id="descripcion"
              placeholder="Agrega detalles de la actividad..."
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              rows={3}
              maxLength={500}
            />

          </div>

          <div className="form-actions">

            <button
              type="button"
              className="btn-secondary"
              onClick={cerrar}
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="btn-primary"
            >
              {eventoEditar
                ? "Guardar cambios"
                : "Guardar evento"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default EventForm;