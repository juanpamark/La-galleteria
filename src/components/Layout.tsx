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
  getProductBySlug,
  INSTAGRAM_URL,
  SOCIAL_HANDLE,
  TIKTOK_URL,
} from '../data/catalog';
import {
  LEGAL_CITY,
  LEGAL_CONTACT_EMAIL,
  LEGAL_PROVIDER_ID,
  LEGAL_PROVIDER_NAME,
  SIC_URL,
} from '../data/legal';

const ROUTES_WITHOUT_MOBILE_CART_BAR = new Set(['/cotizar', '/terminos', '/privacidad']);

function getPageTitle(pathname: string): string {
  if (pathname === '/') return 'La Galletería · New York Cookies a domicilio en Bogotá';
  if (pathname === '/combos') return 'Super Combos · La Galletería Bogotá';
  if (pathname === '/cotizar') return 'Cotizar Eventos y Mayoristas · La Galletería';
  if (pathname === '/domicilios') return 'Domicilios en Bogotá · La Galletería';
  if (pathname === '/terminos') return 'Términos y Condiciones · La Galletería';
  if (pathname === '/privacidad') return 'Tratamiento de Datos · La Galletería';
  if (pathname.startsWith('/producto/')) {
    const slug = pathname.replace('/producto/', '');
    const product = getProductBySlug(slug);
    if (product) return `${product.name} · La Galletería Bogotá`;
  }
  return 'La Galletería · Bogotá';
}

export const Layout: React.FC = () => {
  const { totalUnits, subtotal, needsMoreCookies, cookiesMissing, openDrawer, toast } =
    useStore();
  const location = useLocation();

  const showMobileCartBar =
    totalUnits > 0 && !ROUTES_WITHOUT_MOBILE_CART_BAR.has(location.pathname);

  useEffect(() => {
    document.title = getPageTitle(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    // Accessible focus routing for screen readers without visual focus box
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

  const operatorSuffix = [LEGAL_PROVIDER_NAME, LEGAL_PROVIDER_ID].filter(Boolean).join(' · ');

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
                <Link to="/terminos#pqrs">PQRS y Términos</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Pedidos por WhatsApp</h4>
            <p className="footer-phone num">{DISPLAY_PHONE}</p>
            <p className="footer-note">
              Envíos solo a domicilio en Bogotá desde mínimo 3 galletas.
            </p>
            {LEGAL_CONTACT_EMAIL && (
              <p className="footer-note">
                PQRS:{' '}
                <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</a>
              </p>
            )}
          </div>
        </div>

        <div className="container footer-bottom">
          <span>
            © 2026 La Galletería{operatorSuffix ? ` (${operatorSuffix})` : ''} · {LEGAL_CITY}.
          </span>
          <div className="footer-legal-links">
            <Link to="/terminos">Términos y condiciones</Link>
            <Link to="/privacidad">Tratamiento de datos</Link>
            <a href={SIC_URL} target="_blank" rel="noopener noreferrer">
              Superintendencia de Industria y Comercio (SIC)
            </a>
          </div>
        </div>
      </footer>

      {toast && (
        <div
          className={`cart-toast ${showMobileCartBar ? '' : 'is-without-bar'}`}
          role="status"
          aria-live="polite"
        >
          <Check size={16} aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}

      {showMobileCartBar && (
        <div className="mobile-cart-bar">
          <div className="mobile-cart-summary">
            <strong className="num">
              {totalUnits} {totalUnits === 1 ? 'producto' : 'productos'} · {formatCOP(subtotal)}
            </strong>
            <span>
              {needsMoreCookies
                ? cookiesMissing === 1
                  ? 'Falta 1 galleta (mín. 3)'
                  : `Faltan ${cookiesMissing} galletas (mín. 3)`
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
