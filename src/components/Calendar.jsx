import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
} from "lucide-react";

const nombresMeses = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

const diasSemana = [
  "Lun",
  "Mar",
  "Mié",
  "Jue",
  "Vie",
  "Sáb",
  "Dom",
];

function obtenerFechaLocal(fecha) {
  if (!fecha) return null;

  const [anio, mes, dia] = fecha.split("-").map(Number);

  return new Date(anio, mes - 1, dia);
}

function Calendar({ eventos = [], editarEvento }) {
  const hoy = new Date();

  const [fechaActual, setFechaActual] = useState(
    new Date(hoy.getFullYear(), hoy.getMonth(), 1)
  );

  const [diaSeleccionado, setDiaSeleccionado] = useState(
    hoy.getDate()
  );

  const anio = fechaActual.getFullYear();
  const mes = fechaActual.getMonth();

  const primerDia = new Date(anio, mes, 1).getDay();
  const diasMes = new Date(anio, mes + 1, 0).getDate();
  const espaciosIniciales = (primerDia + 6) % 7;

  const dias = [
    ...Array(espaciosIniciales).fill(null),
    ...Array.from({ length: diasMes }, (_, i) => i + 1),
  ];

  function cambiarMes(direccion) {
    setFechaActual(new Date(anio, mes + direccion, 1));
    setDiaSeleccionado(null);
  }

  function seleccionarDia(dia) {
    setDiaSeleccionado(dia);
  }

  function obtenerEventos(dia) {
    if (!dia) return [];

    return eventos.filter((evento) => {
      const fechaEvento = obtenerFechaLocal(evento.fecha);

      return (
        fechaEvento &&
        fechaEvento.getDate() === dia &&
        fechaEvento.getMonth() === mes &&
        fechaEvento.getFullYear() === anio
      );
    });
  }

  const eventosDelDia = diaSeleccionado
    ? obtenerEventos(diaSeleccionado)
    : [];

  return (
    <div className="calendar-card">
      <div className="calendar-header">
        <div>
          <span className="section-label">
            <CalendarDays size={16} />
            AGENDA
          </span>

          <h2>Calendario</h2>

          <p className="calendar-month">
            {nombresMeses[mes]} {anio}
          </p>
        </div>

        <div className="calendar-navigation">
          <button
            onClick={() => cambiarMes(-1)}
            aria-label="Mes anterior"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={() => cambiarMes(1)}
            aria-label="Mes siguiente"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="calendar-grid">
        {diasSemana.map((dia) => (
          <div key={dia} className="calendar-weekday">
            {dia}
          </div>
        ))}

        {dias.map((dia, indice) => {
          const eventosDelCalendario = obtenerEventos(dia);
          const colorEvento = eventosDelCalendario[0]?.color;

          const esHoy =
            dia === hoy.getDate() &&
            mes === hoy.getMonth() &&
            anio === hoy.getFullYear();

          const seleccionado = dia === diaSeleccionado;

          return (
            <button
              key={indice}
              disabled={!dia}
              className={[
                "calendar-day",
                esHoy ? "today" : "",
                seleccionado ? "selected" : "",
                !dia ? "empty" : "",
              ].join(" ")}
              style={
                colorEvento
                  ? {
                      backgroundColor: colorEvento,
                      borderColor: colorEvento,
                      color: "#fff",
                    }
                  : undefined
              }
              onClick={() => seleccionarDia(dia)}
            >
              {dia && (
                <span className="day-number">{dia}</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="selected-day-events">
        <div className="selected-day-header">
          <h3>
            {diaSeleccionado
              ? `${diaSeleccionado} de ${nombresMeses[mes]}`
              : "Selecciona un día"}
          </h3>

          <span className="event-count">
            {eventosDelDia.length} eventos
          </span>
        </div>

        {eventosDelDia.length === 0 ? (
          <div className="no-events">
            <CalendarDays size={22} />

            <p>
              No hay eventos registrados para este día.
            </p>
          </div>
        ) : (
          <div className="day-events-list">
            {eventosDelDia.map((evento) => (
              <button
                key={evento.id}
                className="day-event"
                onClick={() => editarEvento?.(evento)}
              >
                <span
                  className="event-color"
                  style={{
                    backgroundColor: evento.color || "#6366F1",
                  }}
                />

                <span className="day-event-info">
                  <strong>{evento.titulo}</strong>

                  <span>
                    {evento.hora || "Sin horario"}
                  </span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Calendar;