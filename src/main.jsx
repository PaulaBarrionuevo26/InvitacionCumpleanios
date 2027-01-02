
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

import {
  CalendarDays,
  Clock3,
  MapPin,
  PartyPopper,
  Sparkles,
  Gift,
  Copy,
  Check
} from 'lucide-react';

import './style.css';

function Detail({ icon: Icon, children, className = '' }) {
  return (
    <div className={`detail ${className}`}>
      <span className="detail-icon">
        <Icon size={21} strokeWidth={1.7} />
      </span>
      <span className="detail-text">{children}</span>
    </div>
  );
}

function App() {
  const [showGiftMessage, setShowGiftMessage] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowGiftMessage(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const copyAlias = async () => {
    try {
      await navigator.clipboard.writeText('CHNahuel09');
      setCopied(true);
  
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error('No se pudo copiar el alias:', error);
    }
  };

  return (
    <main className="page">

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grain" />

      <section
        className="invitation"
        aria-label="Invitación de cumpleaños de Christian"
      >

        {/* FUEGOS ARTIFICIALES */}

        <div className="fireworks" aria-hidden="true">

          {['one', 'two', 'three', 'four'].map((number) => (
            <div
              className={`firework burst-${number}`}
              key={number}
            >
              {Array.from({ length: 12 }, (_, i) => (
                <i key={i} style={{ '--i': i }} />
              ))}
            </div>
          ))}

        </div>

        {/* ENCABEZADO */}

        <div className="topline">
          <span />
          UNA NOCHE ESPECIAL
          <span />
        </div>

        <div className="party-icon">
          <PartyPopper size={27} strokeWidth={1.5} />
        </div>

        <p className="eyebrow">
          ESTÁS INVITADO A CELEBRAR
        </p>

        {/* EDAD */}

        <div className="age-wrap">
          <span className="age">18</span>
          <span className="age-label">AÑOS</span>
        </div>

        {/* NOMBRE */}

        <h1>Christian</h1>

        <div className="name-underline" />


{/* MENSAJE E ICONO DE REGALO */}

<div className="message-wrap">

  <div className="gift-icon">
    <Gift size={27} strokeWidth={1.6} />
  </div>

  <p className="message">
    ¡Quiero compartir esta noche<br />
    tan especial con vos!
  </p>

</div>

{/* BURBUJA DEL REGALO */}

<div className={`gift-container ${showGiftMessage ? 'visible' : ''}`}>

  <div className="gift-bubble">

    <span className="bubble-gift">
      <Gift size={19} />
    </span>

    <p>
      Si querés tener un detalle conmigo,
      podés hacerlo a través de mi alias:
    </p>

    <div className="alias-container">
  <strong>CHNahuel09</strong>

  <button
    className="copy-alias"
    onClick={copyAlias}
    aria-label="Copiar alias"
    title="Copiar alias"
  >
    {copied ? <Check size={17} /> : <Copy size={17} />}
  </button>
</div>

  {copied && <span className="copy-feedback">¡Alias copiado! 💙</span>}

    <small>
      ¡Pero lo más importante es compartir
      esta noche juntos! 💙
    </small>

  </div>

</div>
        {/* INFORMACIÓN DEL EVENTO */}

        <div className="details">

          <Detail icon={CalendarDays}>
            Sábado <strong>9 de enero de 2027</strong>
          </Detail>

          <Detail icon={Clock3}>
            <strong>22:00 hs</strong>
            <span className="muted"> hasta las 07:00 hs</span>
          </Detail>

          <Detail icon={MapPin} className="location">
            <strong>Espacio Gol</strong>
            <small>Av. Juan B. Justo 1665</small>
          </Detail>

        </div>


        <div className="drink-note">
          <span className="drink-icon">🥂</span>
          Si vas a consumir alcohol, recordá traer tu propia bebida.
        </div>

        {/* PIE */}

            <div className="bottom-note">
          <Sparkles size={15} />
          ¡TE ESPERO!
          <Sparkles size={15} />
        </div>

      </section>

      <div className="footer">
    Realizado por <strong>Paula Barrionuevo</strong> · Todos los derechos reservados © 2027
  </div>

    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
