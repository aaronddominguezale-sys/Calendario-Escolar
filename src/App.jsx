import { useState } from "react";
import {
  Plus,
  CalendarDays,
  School,
  BookOpen,
  GraduationCap,
} from "lucide-react";

import Calendar from "./components/Calendar";
import EventForm from "./components/EventForm";
import UpcomingEvents from "./components/UpcomingEvents";

import "./styles.css";

function App() {
  const [eventos, setEventos] = useState(() => {
    try {
      const eventosGuardados = localStorage.getItem("eventos-escolares");

      return eventosGuardados
        ? JSON.parse(eventosGuardados)
        : [];
    } catch {
      return [];
    }
  });

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [eventoEditar, setEventoEditar] = useState(null);

  function guardarEvento(nuevoEvento) {
    let eventosActualizados;

    if (nuevoEvento.id) {
      eventosActualizados = eventos.map((evento) =>
        evento.id === nuevoEvento.id ? nuevoEvento : evento
      );
    } else {
      eventosActualizados = [
        ...eventos,
        {
          ...nuevoEvento,
          id: Date.now(),
        },
      ];
    }

    setEventos(eventosActualizados);

    localStorage.setItem(
      "eventos-escolares",
      JSON.stringify(eventosActualizados)
    );

    setMostrarFormulario(false);
    setEventoEditar(null);
  }

  function eliminarEvento(id) {
    const eventosActualizados = eventos.filter(
      (evento) => evento.id !== id
    );

    setEventos(eventosActualizados);

    localStorage.setItem(
      "eventos-escolares",
      JSON.stringify(eventosActualizados)
    );
  }

  function abrirFormulario() {
    setEventoEditar(null);
    setMostrarFormulario(true);
  }

  function editarEvento(evento) {
    setEventoEditar(evento);
    setMostrarFormulario(true);
  }

  function cerrarFormulario() {
    setMostrarFormulario(false);
    setEventoEditar(null);
  }

  return (
    <div className="app">

      <header className="header">

        <div className="logo">
          <div className="logo-icon">
            <School size={27} />
          </div>

          <div>
            <h1>Calendario Escolar</h1>
            <p>CECyTE García I</p>
          </div>
        </div>

        <button
          className="btn-primary"
          onClick={abrirFormulario}
        >
          <Plus size={19} />
          <span>Nuevo evento</span>
        </button>

      </header>

      <main className="main">

        <section className="welcome">

          <div className="welcome-content">

            <span className="welcome-label">
              <GraduationCap size={16} />
              ORGANIZACIÓN ESCOLAR
            </span>

            <h2>Organiza tus actividades escolares</h2>

            <p>
              Consulta tus clases, exámenes, tareas y próximos eventos
              desde un solo lugar.
            </p>

            <button
              className="welcome-button"
              onClick={abrirFormulario}
            >
              <Plus size={18} />
              Agregar actividad
            </button>

          </div>

          <div className="welcome-decoration">
            <CalendarDays size={100} strokeWidth={1.2} />
            <BookOpen size={42} strokeWidth={1.5} />
          </div>

        </section>

        <section className="calendar-section">

          <Calendar
            eventos={eventos}
            editarEvento={editarEvento}
          />

        </section>

        <section className="upcoming-section">

          <UpcomingEvents
            eventos={eventos}
            eliminarEvento={eliminarEvento}
            editarEvento={editarEvento}
          />

        </section>

      </main>

      {mostrarFormulario && (
        <EventForm
          guardarEvento={guardarEvento}
          cerrar={cerrarFormulario}
          eventoEditar={eventoEditar}
        />
      )}

      <footer className="footer">
        <School size={17} />

        <span>
          CECyTE García I · Calendario Escolar Digital
        </span>
      </footer>

    </div>
  );
}

export default App;