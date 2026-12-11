import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Flame,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Users,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import {
  ALL_CATALOG_PRODUCTS,
  formatCOP,
  GALLETORTA_EXTRA_FILLING_PRICE,
  GALLETORTA_FLAVORS,
  getProductBySlug,
  type Product,
} from '../data/catalog';
import { useStore } from '../context/store';
import { getGalletortaPrice } from '../types/order';
import { navigateWithViewTransition } from '../utils/viewTransition';

interface ProductDetailContentProps {
  product: Product;
}

const ProductDetailContent: React.FC<ProductDetailContentProps> = ({ product }) => {
  const navigate = useNavigate();
  const { addProduct, addGalletorta, openDrawer, totalUnits } = useStore();

  const [quantity, setQuantity] = useState(1);
  const [galletortaFlavor, setGalletortaFlavor] = useState(GALLETORTA_FLAVORS[0]);
  const [extraFilling, setExtraFilling] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const isGalletorta = product.category === 'galletorta';
  const unitPrice = isGalletorta ? getGalletortaPrice(extraFilling) : product.price;
  const lineTotal = unitPrice * quantity;

  const relatedProducts = product.relatedSlugs
    .map((s) => ALL_CATALOG_PRODUCTS.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const categoryLabel =
    product.category === 'cookie'
      ? 'New York Cookies'
      : product.category === 'cuchareable'
      ? 'Cuchareables 5 oz'
      : 'Galletorta';

  const handleAdd = () => {
    if (isGalletorta) {
      addGalletorta(galletortaFlavor, extraFilling, quantity);
    } else {
      addProduct(product, quantity);
    }
    setAddedFeedback(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="pdp-page">
      <div className="container pdp-top-bar">
        <button
          type="button"
          className="back-link"
          onClick={() => navigateWithViewTransition(navigate, '/#menu')}
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Volver al menú
        </button>

        <nav className="breadcrumb" aria-label="Ruta de navegación">
          <Link to="/">Inicio</Link>
          <span aria-hidden="true">/</span>
          <Link to="/#menu">{categoryLabel}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>
      </div>

      <section className="container pdp-grid">
        <div className="pdp-gallery">
          <div className="pdp-photo-frame">
            <img
              src={product.image}
              alt={`${product.name} — ${product.subtitle} de La Galletería`}
              data-vt-hero="true"
              style={{ viewTransitionName: 'product-hero-media' }}
            />
            {product.tag && <span className="menu-card-tag">{product.tag}</span>}
          </div>
        </div>

        <div className="pdp-info">
          <div className="pdp-title-block">
            <h1>{product.name}</h1>
            <p className="pdp-script">{product.subtitle}</p>
          </div>

          <div className="pdp-price-row">
            <span className="price-pill price-pill-lg num">{formatCOP(unitPrice)}</span>
            {product.category === 'cookie' && (
              <span className="pdp-unit-note">
                {product.excludedFromCombo
                  ? 'Edición especial individual (no aplica en Super Combos)'
                  : 'También disponible en Super Combos de 4, 6 u 8'}
              </span>
            )}
            {product.category === 'cuchareable' && (
              <span className="pdp-unit-note">Presentación en vaso sellado de 5 onzas</span>
            )}
          </div>

          <p className="pdp-description">{product.description}</p>

          {isGalletorta && (
            <div className="pdp-galletorta-config">
              <div className="galletorta-portions">
                <span>
                  <Users size={15} aria-hidden="true" /> 3 a 4 porciones normales
                </span>
                <span>5 a 6 porciones pequeñas</span>
              </div>

              <div className="pdp-flavor-picker">
                <span className="field-label">Elige tu sabor favorito</span>
                <div
                  className="flavor-chip-grid"
                  role="radiogroup"
                  aria-label="Sabor de Galletorta"
                >
                  {GALLETORTA_FLAVORS.map((flavor) => {
                    const active = galletortaFlavor === flavor;
                    return (
                      <button
                        key={flavor}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setGalletortaFlavor(flavor)}
                        className={`flavor-chip ${active ? 'is-active' : ''}`}
                      >
                        {flavor}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="extra-filling-toggle">
                <input
                  type="checkbox"
                  checked={extraFilling}
                  onChange={(e) => setExtraFilling(e.target.checked)}
                />
                <span>
                  Agregar relleno extra{' '}
                  <strong className="num">+{formatCOP(GALLETORTA_EXTRA_FILLING_PRICE)}</strong>
                </span>
              </label>
            </div>
          )}

          <div className="pdp-purchase-bar">
            <div className="stepper stepper-lg" aria-label="Cantidad a agregar">
              <button
                type="button"
                aria-label="Disminuir cantidad"
                disabled={quantity <= 1}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                <Minus size={16} aria-hidden="true" />
              </button>
              <span className="num">{quantity}</span>
              <button
                type="button"
                aria-label="Aumentar cantidad"
                onClick={() => setQuantity((q) => q + 1)}
              >
                <Plus size={16} aria-hidden="true" />
              </button>
            </div>

            <button type="button" className="btn btn-primary pdp-add-btn" onClick={handleAdd}>
              {addedFeedback ? (
                <>
                  <Check size={18} aria-hidden="true" />
                  Agregado a tu bolsa
                </>
              ) : (
                <>
                  <ShoppingBag size={18} aria-hidden="true" />
                  Agregar · <span className="num">{formatCOP(lineTotal)}</span>
                </>
              )}
            </button>
          </div>

          {totalUnits > 0 && (
            <button type="button" className="pdp-open-bag-link" onClick={openDrawer}>
              Ver mi bolsa y completar pedido por WhatsApp →
            </button>
          )}

          <dl className="pdp-specs">
            <div>
              <dt>Base</dt>
              <dd>{product.details.base}</dd>
            </div>
            <div>
              <dt>Relleno</dt>
              <dd>{product.details.filling}</dd>
            </div>
            <div>
              <dt>Textura</dt>
              <dd>{product.details.texture}</dd>
            </div>
          </dl>

          <div className="pdp-tip-box">
            <Flame size={18} aria-hidden="true" />
            <div>
              <strong>Cómo disfrutarla mejor</strong>
              <p>{product.details.servingTip}</p>
            </div>
          </div>

          {product.category === 'cookie' && !product.excludedFromCombo && (
            <Link to="/combos" className="pdp-combo-callout">
              <Package size={18} aria-hidden="true" />
              <div>
                <strong>¿Prefieres armar una caja?</strong>
                <span>Incluye {product.name} en un Super Combo de 4, 6 u 8 galletas →</span>
              </div>
            </Link>
          )}
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="pdp-related">
          <div className="container">
            <div className="pdp-related-head">
              <h2>También te puede provocar</h2>
              <Link to="/#menu" className="text-link">
                Ver todo el menú →
              </Link>
            </div>
            <div className="menu-grid menu-grid-3 pdp-related-grid">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export const ProductDetailPage: React.FC = () => {
  const { slug = '' } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <section className="page-band">
        <div className="container not-found-box">
          <h1>Producto no encontrado</h1>
          <p>El sabor que buscas no está disponible o cambió de dirección.</p>
          <Link to="/#menu" className="btn btn-primary">
            Volver al menú
          </Link>
        </div>
      </section>
    );
  }

  return <ProductDetailContent key={product.slug} product={product} />;
};
