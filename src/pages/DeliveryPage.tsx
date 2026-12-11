import React from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  ExternalLink,
  Flame,
  MessageCircle,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import {
  DISPLAY_PHONE,
  FAQS,
  INSTAGRAM_URL,
  SOCIAL_HANDLE,
  TIKTOK_URL,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import { useStore } from '../context/store';

export const DeliveryPage: React.FC = () => {
  const { openDrawer } = useStore();

  return (
    <div className="inner-page">
      <section className="page-hero-band">
        <div className="container page-hero-inner">
          <div>
            <h1>Domicilios en Bogotá</h1>
            <p className="section-script">Directo del horno hasta tu puerta</p>
            <p className="page-hero-lead">
              Trabajamos únicamente con pedidos a domicilio en Bogotá desde mínimo 3 galletas. Al
              confirmar tu dirección por WhatsApp te indicamos el valor exacto del envío según tu
              localidad y barrio.
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={openDrawer}>
            <ShoppingBag size={18} aria-hidden="true" />
            Abrir mi bolsa
          </button>
        </div>
      </section>

      <section className="page-band">
        <div className="container">
          <div className="delivery-steps-grid">
            <div className="info-card">
              <ShoppingBag size={22} aria-hidden="true" />
              <h3>1. Arma tu pedido</h3>
              <p>
                Elige mínimo 3 New York Cookies, un Super Combo de 4, 6 u 8, una Galletorta o
                nuestros Cuchareables de 5 onzas.
              </p>
            </div>

            <div className="info-card">
              <MessageCircle size={22} aria-hidden="true" />
              <h3>2. Comparte tus 4 datos</h3>
              <p>
                Nombre, dirección con localidad y barrio, sabores elegidos y número de celular para
                atenderte rápido en WhatsApp.
              </p>
            </div>

            <div className="info-card">
              <Clock size={22} aria-hidden="true" />
              <h3>3. Horneo al momento</h3>
              <p>
                Confirmamos disponibilidad y valor exacto del domicilio según tu barrio antes de
                despachar tu pedido calientito.
              </p>
            </div>

            <div className="info-card">
              <Flame size={22} aria-hidden="true" />
              <h3>4. Disfrútalas tibias</h3>
              <p>
                Si quieres revivir el centro derretido en casa, calienta cada galleta 10 a 15
                segundos en microondas.
              </p>
            </div>
          </div>

          <div className="faq-social-grid">
            <div className="faq-column">
              <h2>Preguntas frecuentes</h2>
              <div className="faq-list">
                {FAQS.map((item) => (
                  <details key={item.question} className="faq-item">
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>

            <aside className="social-connect-card">
              <Truck size={24} aria-hidden="true" />
              <h3>Síguenos y pide directo</h3>
              <p>
                En TikTok e Instagram publicamos nuestros horneos diarios, promociones y antojos
                recién salidos del horno.
              </p>

              <div className="social-stats-row">
                <div>
                  <strong className="num">59.7K</strong>
                  <span>Seguidores TikTok</span>
                </div>
                <div>
                  <strong className="num">667K</strong>
                  <span>Me gusta</span>
                </div>
              </div>

              <div className="social-links-stack">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary social-wa-btn"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>
                    WhatsApp <span className="num">{DISPLAY_PHONE}</span>
                  </span>
                </a>
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  TikTok {SOCIAL_HANDLE}
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  Instagram {SOCIAL_HANDLE}
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
                <Link to="/terminos" className="text-link">
                  Ver términos y condiciones →
                </Link>
                <Link to="/privacidad" className="text-link">
                  Política de tratamiento de datos →
                </Link>
              </div>

              <div className="social-card-footer">
                <span>¿Evento o pedido corporativo?</span>
                <Link to="/cotizar" className="text-link">
                  Ir al cotizador de eventos →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};
