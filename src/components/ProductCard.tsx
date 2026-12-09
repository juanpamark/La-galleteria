import React, { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { formatCOP, type Product } from '../data/catalog';
import { useStore } from '../context/store';
import { navigateWithViewTransition } from '../utils/viewTransition';

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, featured = false }) => {
  const { productQuantities, addProduct, adjustProductQuantity } = useStore();
  const navigate = useNavigate();
  const imgRef = useRef<HTMLImageElement | null>(null);

  const qty = productQuantities[product.id] ?? 0;
  const isGalletorta = product.category === 'galletorta';
  const targetUrl = `/producto/${product.slug}`;

  const handleOpenProduct = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigateWithViewTransition(navigate, targetUrl, imgRef.current);
  };

  return (
    <article className={`menu-card ${featured ? 'is-featured' : ''}`}>
      <div className="menu-card-media">
        <img
          ref={imgRef}
          src={product.image}
          alt={`${product.name} — ${product.subtitle} de La Galletería`}
          loading="lazy"
        />
        {product.tag && <span className="menu-card-tag">{product.tag}</span>}
      </div>

      <header className="menu-card-head">
        <h3>
          <Link
            to={targetUrl}
            className="card-link"
            onClick={handleOpenProduct}
          >
            {product.name}
          </Link>
        </h3>
        <span className="menu-card-price num">{formatCOP(product.price)}</span>
      </header>

      <p className="menu-card-desc">{product.shortDescription}</p>

      <footer className="menu-card-footer">
        {isGalletorta ? (
          <Link
            to={targetUrl}
            className="btn btn-card-add"
            onClick={handleOpenProduct}
          >
            Elegir sabor
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        ) : qty === 0 ? (
          <button
            type="button"
            className="btn btn-card-add"
            onClick={() => addProduct(product, 1)}
            aria-label={`Agregar ${product.name} por ${formatCOP(product.price)}`}
          >
            <Plus size={15} aria-hidden="true" />
            Agregar
          </button>
        ) : (
          <div className="menu-card-stepper" aria-label={`Cantidad de ${product.name} en tu bolsa`}>
            <button
              type="button"
              aria-label={`Quitar una ${product.name}`}
              onClick={() => adjustProductQuantity(product.id, -1)}
            >
              <Minus size={14} aria-hidden="true" />
            </button>
            <span className="num">{qty}</span>
            <button
              type="button"
              aria-label={`Sumar una ${product.name}`}
              onClick={() => adjustProductQuantity(product.id, 1)}
            >
              <Plus size={14} aria-hidden="true" />
            </button>
          </div>
        )}
      </footer>
    </article>
  );
};
