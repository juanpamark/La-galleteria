import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BrandSeal } from './BrandSeal';
import { useStore } from '../context/store';
import { formatCOP } from '../data/catalog';
import { navigateWithViewTransition } from '../utils/viewTransition';

export const SiteHeader: React.FC = () => {
  const { totalUnits, subtotal, openDrawer } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpenRoute, setMenuOpenRoute] = useState<string | null>(null);

  const routeKey = `${location.pathname}${location.hash}`;
  const mobileMenuOpen = menuOpenRoute === routeKey;
  const setMobileMenuOpen = (open: boolean) => {
    setMenuOpenRoute(open ? routeKey : null);
  };

  const isHome = location.pathname === '/';
  const isTransparent = isHome && !scrolled && !mobileMenuOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpenRoute(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleMenuAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById('menu');
      target?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigateWithViewTransition(navigate, '/#menu');
    }
  };

  return (
    <header className={`site-header ${isTransparent ? 'is-over-hero' : 'is-solid'}`}>
      <div className="container header-inner">
        <Link
          to="/"
          className="brand-lockup"
          onClick={(e) => {
            if (location.pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <BrandSeal size={44} />
          <div>
            <span className="brand-name">La Galletería</span>
            <span className="brand-city">Bogotá · Solo a domicilio</span>
          </div>
        </Link>

        <nav className="site-nav" aria-label="Navegación principal">
          <ul className="nav-list">
            <li>
              <a
                href="/#menu"
                onClick={handleMenuAnchorClick}
                aria-current={location.pathname === '/' ? 'page' : undefined}
              >
                Menú
              </a>
            </li>
            <li>
              <NavLink
                to="/combos"
                className={({ isActive }) => (isActive ? 'is-current' : '')}
              >
                Super Combos
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/cotizar"
                className={({ isActive }) => (isActive ? 'is-current' : '')}
              >
                Eventos y Mayoristas
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/domicilios"
                className={({ isActive }) => (isActive ? 'is-current' : '')}
              >
                Domicilios
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="cart-trigger"
            onClick={openDrawer}
            aria-label={
              totalUnits > 0
                ? `Abrir bolsa con ${totalUnits} productos, subtotal ${formatCOP(subtotal)}`
                : 'Abrir bolsa de pedido'
            }
          >
            <ShoppingBag size={18} aria-hidden="true" />
            <span className="cart-trigger-label">Bolsa</span>
            {totalUnits > 0 && (
              <>
                <span className="cart-trigger-badge num">{totalUnits}</span>
                <span className="cart-trigger-total num">{formatCOP(subtotal)}</span>
              </>
            )}
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div id="mobile-nav-panel" className="mobile-nav-panel">
          <ul className="mobile-nav-list">
            <li>
              <a href="/#menu" onClick={handleMenuAnchorClick}>
                Menú de sabores
              </a>
            </li>
            <li>
              <NavLink to="/combos" onClick={() => setMobileMenuOpen(false)}>
                Super Combos (4, 6 y 8)
              </NavLink>
            </li>
            <li>
              <NavLink to="/producto/galletorta" onClick={() => setMobileMenuOpen(false)}>
                Galletorta para compartir
              </NavLink>
            </li>
            <li>
              <NavLink to="/cotizar" onClick={() => setMobileMenuOpen(false)}>
                Cotizar eventos y mayoristas
              </NavLink>
            </li>
            <li>
              <NavLink to="/domicilios" onClick={() => setMobileMenuOpen(false)}>
                Domicilios en Bogotá y FAQ
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};
