import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Gift,
  Layers,
  Package,
  Truck,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import {
  ALL_CATALOG_PRODUCTS,
  CUCHAREABLES,
  GALLETORTA_PRODUCT,
  NEW_YORK_COOKIES,
} from '../data/catalog';
import { useStore } from '../context/store';

type MenuFilter = 'all' | 'cookies' | 'cuchareables' | 'galletorta' | 'colombian';

export const HomePage: React.FC = () => {
  const [filter, setFilter] = useState<MenuFilter>('all');
  const { totalCookies, needsMoreCookies, cookiesMissing, openDrawer, totalUnits } = useStore();

  const filteredProducts = useMemo(() => {
    if (filter === 'cookies') return NEW_YORK_COOKIES;
    if (filter === 'cuchareables') return CUCHAREABLES;
    if (filter === 'galletorta') return [GALLETORTA_PRODUCT];
    if (filter === 'colombian') {
      return ALL_CATALOG_PRODUCTS.filter((p) => p.colombian);
    }
    return ALL_CATALOG_PRODUCTS;
  }, [filter]);

  const scrollToMenu = (targetFilter?: MenuFilter) => {
    if (targetFilter) setFilter(targetFilter);
    window.setTimeout(() => {
      document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
    }, 20);
  };

  return (
    <>
      {/* FULL-BLEED EDITORIAL HERO */}
      <section className="hero-editorial" aria-label="Bienvenida a La Galletería">
        <div className="hero-media" aria-hidden="true">
          <img
            src="/images/hero-cookie.jpg"
            alt=""
            fetchPriority="high"
            width={1920}
            height={1080}
          />
          <div className="hero-scrim" />
        </div>

        <div className="container hero-editorial-content">
          <h1 className="hero-wordmark">La Galletería</h1>
          <p className="hero-tagline">
            New York Cookies rellenas, horneadas al momento en Bogotá
          </p>

          <div className="hero-cta-group">
            <button
              type="button"
              className="btn btn-hero-primary"
              onClick={() => scrollToMenu()}
            >
              Ver menú
              <ArrowDown size={18} aria-hidden="true" />
            </button>
            <Link to="/cotizar" className="btn btn-hero-ghost">
              Cotizar eventos
            </Link>
          </div>
        </div>
      </section>

      {/* COMMERCE / PURCHASE OPTIONS RIBBON */}
      <section className="commerce-ribbon" aria-label="Opciones de compra y envíos">
        <div className="container ribbon-grid">
          <Link to="/domicilios" className="ribbon-item">
            <Truck size={20} aria-hidden="true" />
            <div>
              <strong>Envíos desde 3 galletas</strong>
              <span>Solo a domicilio en Bogotá · Horneo al momento</span>
            </div>
          </Link>

          <Link to="/combos" className="ribbon-item">
            <Package size={20} aria-hidden="true" />
            <div>
              <strong>Super Combos de 4, 6 y 8</strong>
              <span>Desde $32.000 · Arma tu caja a tu gusto</span>
            </div>
          </Link>

          <button
            type="button"
            className="ribbon-item"
            onClick={() => scrollToMenu('cuchareables')}
          >
            <Layers size={20} aria-hidden="true" />
            <div>
              <strong>Galletorta y Cuchareables</strong>
              <span>En molde para compartir o vaso de 5 oz</span>
            </div>
          </button>

          <Link to="/cotizar" className="ribbon-item">
            <Gift size={20} aria-hidden="true" />
            <div>
              <strong>Cotiza muchas galletas</strong>
              <span>Eventos, oficinas, cumpleaños y mayoristas</span>
            </div>
          </Link>
        </div>
      </section>

      {/* STANDARD E-COMMERCE MENU */}
      <section id="menu" className="menu-section">
        <div className="container">
          <div className="menu-header">
            <div>
              <h2>Nuestro menú</h2>
              <p className="section-script">Hechas con amor, rellenas de sabor</p>
            </div>

            <div className="menu-status-chip">
              {totalUnits === 0 ? (
                <span>Envíos en Bogotá desde mínimo 3 galletas</span>
              ) : needsMoreCookies ? (
                <button type="button" onClick={openDrawer}>
                  Llevas {totalCookies} {totalCookies === 1 ? 'galleta' : 'galletas'} · Te{' '}
                  {cookiesMissing === 1 ? 'falta 1' : `faltan ${cookiesMissing}`} para envío →
                </button>
              ) : (
                <button type="button" onClick={openDrawer} className="is-ready">
                  Tu pedido está listo para WhatsApp · Ver bolsa →
                </button>
              )}
            </div>
          </div>

          <div className="menu-filter-sticky">
            <div className="filter-scroll" role="tablist" aria-label="Filtrar menú por categoría">
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'all'}
                className={`filter-pill ${filter === 'all' ? 'is-active' : ''}`}
                onClick={() => setFilter('all')}
              >
                Todo ({ALL_CATALOG_PRODUCTS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'cookies'}
                className={`filter-pill ${filter === 'cookies' ? 'is-active' : ''}`}
                onClick={() => setFilter('cookies')}
              >
                New York Cookies ({NEW_YORK_COOKIES.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'cuchareables'}
                className={`filter-pill ${filter === 'cuchareables' ? 'is-active' : ''}`}
                onClick={() => setFilter('cuchareables')}
              >
                Cuchareables 5 oz ({CUCHAREABLES.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'galletorta'}
                className={`filter-pill ${filter === 'galletorta' ? 'is-active' : ''}`}
                onClick={() => setFilter('galletorta')}
              >
                Galletorta
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={filter === 'colombian'}
                className={`filter-pill ${filter === 'colombian' ? 'is-active' : ''}`}
                onClick={() => setFilter('colombian')}
              >
                Sabores colombianos
              </button>
            </div>
          </div>

          <div className="menu-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                featured={filter === 'all' && product.category === 'galletorta'}
              />
            ))}
          </div>
        </div>
      </section>

      {/* MULTIPAGE STOREFRONT PATHWAYS (COMBOS + BULK QUOTE) */}
      <section className="pathways-section" aria-label="Otras formas de pedir">
        <div className="container pathways-grid">
          <div className="pathway-card pathway-combos">
            <div className="pathway-content">
              <h3>Arma tu Super Combo</h3>
              <p className="pathway-script">Cajas de 4, 6 u 8 New York Cookies</p>
              <p>
                Combina tus sabores favoritos de $8.000 en una caja lista para compartir o regalar
                en Bogotá. También puedes sumar Pistacho individual.
              </p>
              <Link to="/combos" className="btn btn-primary">
                Armar mi caja
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div className="pathway-visual">
              <img
                src="/images/cookie-redvelvet.jpg"
                alt="Super Combo de New York Cookies rellenas"
                loading="lazy"
              />
            </div>
          </div>

          <div className="pathway-card pathway-events">
            <div className="pathway-content">
              <h3>¿Necesitas muchas galletas?</h3>
              <p className="pathway-script">Eventos, empresas y celebraciones</p>
              <p>
                Cumpleaños, oficinas, regalos corporativos o bodas en Bogotá. Cuéntanos tu fecha,
                cantidad y sabores y te cotizamos directo por WhatsApp.
              </p>
              <Link to="/cotizar" className="btn btn-outline">
                Cotizar pedido grande
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div className="pathway-visual">
              <img
                src="/images/cookie-pistacho.jpg"
                alt="Galletas artesanales para eventos y empresas en Bogotá"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
