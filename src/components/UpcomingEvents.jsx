import {
  CalendarDays,
  Clock,
  Trash2,
  Pencil,
} from "lucide-react";

const nombresMeses = [
  "Ene",
  "Feb",
  "Mar",
  "Abr",
  "May",
  "Jun",
  "Jul",
  "Ago",
  "Sep",
  "Oct",
  "Nov",
  "Dic",
];

function obtenerFechaLocal(fecha) {
  if (!fecha) return null;

  const [anio, mes, dia] = fecha.split("-").map(Number);

  return new Date(anio, mes - 1, dia);
}

function UpcomingEvents({
  eventos = [],
  eliminarEvento,
  editarEvento,
}) {
  const hoy = new Date();

  hoy.setHours(0, 0, 0, 0);

  const eventosOrdenados = [...eventos]
    .filter((evento) => {
      const fechaEvento = obtenerFechaLocal(evento.fecha);

      return fechaEvento && fechaEvento >= hoy;
    })
    .sort((a, b) => {
      const fechaA = `${a.fecha} ${a.hora || "00:00"}`;
      const fechaB = `${b.fecha} ${b.hora || "00:00"}`;

      return fechaA.localeCompare(fechaB);
    })
    .slice(0, 5);

  return (
    <div className="upcoming-card">

      <div className="upcoming-header">

        <div>
          <span className="section-label">
            <Clock size={16} />
            ORGANIZACIÓN
          </span>

          <h2>Próximos eventos</h2>

          <p>
            Tus siguientes actividades escolares.
          </p>
        </div>

        <div className="upcoming-total">
          {eventosOrdenados.length}
        </div>

      </div>

      {eventosOrdenados.length === 0 ? (
        <div className="upcoming-empty">

          <CalendarDays size={36} />

          <h3>No tienes eventos próximos</h3>

          <p>
            Agrega una tarea, examen o actividad escolar
            para comenzar a organizarte.
          </p>

        </div>
      ) : (
        <div className="upcoming-list">

          {eventosOrdenados.map((evento) => {
            const fecha = obtenerFechaLocal(evento.fecha);

            return (
              <article
                key={evento.id}
                className="upcoming-event"
              >

                <div className="upcoming-date">

                  <span>
                    {fecha.getDate()}
                  </span>

                  <small>
                    {nombresMeses[fecha.getMonth()]}
                  </small>

                </div>

                <div className="upcoming-event-info">

                  <span
                    className={`event-type ${evento.tipo}`}
                  >
                    {evento.tipo}
                  </span>

                  <h3>{evento.titulo}</h3>

                  <p>
                    <Clock size={14} />

                    {evento.hora || "Sin horario"}
                  </p>

                </div>

                <div className="upcoming-actions">

                  <button
                    className="icon-button"
                    onClick={() => editarEvento(evento)}
                    aria-label="Editar evento"
                    title="Editar"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    className="icon-button delete-button"
                    onClick={() => {
                      const confirmar = window.confirm(
                        "¿Deseas eliminar este evento?"
                      );

                      if (confirmar) {
                        eliminarEvento(evento.id);
                      }
                    }}
                    aria-label="Eliminar evento"
                    title="Eliminar"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

              </article>
            );
          })}

        </div>
      )}

    </div>
  );
}

export default UpcomingEvents;