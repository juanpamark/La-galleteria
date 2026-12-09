import React, { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Check, ShoppingBag } from 'lucide-react';
import { BrandSeal } from './BrandSeal';
import { OrderDrawer } from './OrderDrawer';
import { SiteHeader } from './SiteHeader';
import { useStore } from '../context/store';
import {
  DISPLAY_PHONE,
  formatCOP,
  INSTAGRAM_URL,
  SOCIAL_HANDLE,
  TIKTOK_URL,
} from '../data/catalog';

export const Layout: React.FC = () => {
  const { totalUnits, subtotal, needsMoreCookies, cookiesMissing, openDrawer, toast } =
    useStore();
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    // Accessible focus routing to newly navigated page heading when not on home top
    if (location.pathname !== '/') {
      window.setTimeout(() => {
        const heading = document.querySelector<HTMLElement>('main h1');
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
        }
      }, 40);
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>

      <SiteHeader />

      <main id="main-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <BrandSeal size={56} />
            <div>
              <strong>La Galletería</strong>
              <p>
                New York Cookies rellenas, Galletorta y Cuchareables en Bogotá. Hechas con amor,
                rellenas de sabor.
              </p>
            </div>
          </div>

          <div className="footer-col">
            <h4>Tienda</h4>
            <ul>
              <li>
                <Link to="/#menu">Menú de sabores</Link>
              </li>
              <li>
                <Link to="/combos">Super Combos (4, 6 y 8)</Link>
              </li>
              <li>
                <Link to="/producto/galletorta">Galletorta</Link>
              </li>
              <li>
                <Link to="/cotizar">Eventos y mayoristas</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Ayuda y redes</h4>
            <ul>
              <li>
                <Link to="/domicilios">Domicilios y preguntas frecuentes</Link>
              </li>
              <li>
                <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer">
                  TikTok {SOCIAL_HANDLE}
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  Instagram {SOCIAL_HANDLE}
                </a>
              </li>
              <li>
                <Link to="/terminos">Términos y condiciones</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Pedidos por WhatsApp</h4>
            <p className="footer-phone num">{DISPLAY_PHONE}</p>
            <p className="footer-note">
              Envíos solo a domicilio en Bogotá desde mínimo 3 galletas.
            </p>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© 2026 La Galletería · Bogotá, Colombia. Todos los derechos reservados.</span>
          <div className="footer-legal-links">
            <Link to="/terminos">Términos y condiciones</Link>
            <Link to="/terminos#datos">Tratamiento de datos</Link>
          </div>
        </div>
      </footer>

      {toast && (
        <div className="cart-toast" role="status" aria-live="polite">
          <Check size={16} aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}

      {totalUnits > 0 && (
        <div className="mobile-cart-bar">
          <div>
            <strong className="num">
              {totalUnits} {totalUnits === 1 ? 'producto' : 'productos'} · {formatCOP(subtotal)}
            </strong>
            <span>
              {needsMoreCookies
                ? `Te ${cookiesMissing === 1 ? 'falta 1 galleta' : `faltan ${cookiesMissing} galletas`} para el envío mínimo`
                : 'Listo para pedir por WhatsApp'}
            </span>
          </div>
          <button type="button" className="btn btn-primary" onClick={openDrawer}>
            <ShoppingBag size={16} aria-hidden="true" />
            Ver bolsa
          </button>
        </div>
      )}

      <OrderDrawer />
    </div>
  );
};
