import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  BOGOTA_LOCALIDADES,
  DISPLAY_PHONE,
  formatCOP,
  NEW_YORK_COOKIES,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import { useStore } from '../context/store';
import { formatWhatsAppOrderMessage } from '../types/order';

export const OrderDrawer: React.FC = () => {
  const {
    cart,
    customer,
    drawerOpen,
    subtotal,
    needsMoreCookies,
    cookiesMissing,
    closeDrawer,
    updateCustomer,
    updateCartQty,
    removeCartItem,
    quickAddCookieById,
  } = useStore();

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (drawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!drawerOpen && dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  const whatsappMessage = formatWhatsAppOrderMessage(cart, customer);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const isFormReady =
    cart.length > 0 &&
    !needsMoreCookies &&
    customer.name.trim().length > 1 &&
    customer.address.trim().length > 3 &&
    customer.phone.trim().length >= 7;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const quickSuggestions = NEW_YORK_COOKIES.slice(0, 3);

  return (
    <dialog
      ref={dialogRef}
      className="cart-dialog"
      aria-labelledby="cart-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        closeDrawer();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          closeDrawer();
        }
      }}
    >
      <div className="cart-sheet">
        <div className="drawer-header">
          <div>
            <h2 id="cart-dialog-title">Tu bolsa de pedido</h2>
            <p className="drawer-subtitle">
              Solo domicilios en Bogotá · WhatsApp {DISPLAY_PHONE}
            </p>
          </div>
          <button
            type="button"
            className="drawer-close"
            onClick={closeDrawer}
            aria-label="Cerrar bolsa de pedido"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="drawer-empty">
              <ShoppingBag size={36} strokeWidth={1.6} aria-hidden="true" />
              <h3>Tu bolsa está vacía</h3>
              <p>
                Hacemos envíos a domicilio en Bogotá desde mínimo 3 galletas, o puedes iniciar con
                un Super Combo, Galletorta o Cuchareables.
              </p>
              <div className="drawer-suggestions">
                <span>Agrega tus favoritas rápido:</span>
                <div className="drawer-suggestion-list">
                  {quickSuggestions.map((cookie) => (
                    <button
                      key={cookie.id}
                      type="button"
                      className="btn btn-outline-sm"
                      onClick={() => quickAddCookieById(cookie.id)}
                    >
                      <Plus size={14} aria-hidden="true" /> {cookie.name} ({formatCOP(cookie.price)})
                    </button>
                  ))}
                </div>
                <Link
                  to="/combos"
                  className="drawer-combo-link"
                  onClick={closeDrawer}
                >
                  O arma un Super Combo de 4, 6 u 8 galletas →
                </Link>
              </div>
            </div>
          ) : (
            <>
              {needsMoreCookies && (
                <div className="min-order-banner" role="status">
                  <AlertCircle size={18} aria-hidden="true" />
                  <div>
                    <strong>
                      Te{' '}
                      {cookiesMissing === 1
                        ? 'falta 1 galleta'
                        : `faltan ${cookiesMissing} galletas`}{' '}
                      para el envío mínimo (3 galletas).
                    </strong>
                    <div className="min-order-quick">
                      {quickSuggestions.map((cookie) => (
                        <button
                          key={cookie.id}
                          type="button"
                          onClick={() => quickAddCookieById(cookie.id)}
                        >
                          + {cookie.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <ul className="drawer-items">
                {cart.map((item) => {
                  const displayName = item.kind === 'galletorta' ? 'Galletorta' : item.name;
                  return (
                    <li key={item.key} className="drawer-item">
                      <div className="drawer-item-info">
                        <strong>{displayName}</strong>
                        {item.kind === 'combo' && (
                          <span className="drawer-item-meta">
                            {Object.entries(item.flavors)
                              .map(([flavor, qty]) => `${qty} ${flavor}`)
                              .join(' · ')}
                          </span>
                        )}
                        {item.kind === 'galletorta' && (
                          <span className="drawer-item-meta">
                            Sabor: {item.flavor}
                            {item.extraFilling ? ' + Relleno extra' : ''}
                          </span>
                        )}
                        <span className="drawer-item-price num">
                          {formatCOP(item.unitPrice * item.quantity)}
                        </span>
                      </div>

                      <div className="drawer-item-controls">
                        <div className="stepper">
                          <button
                            type="button"
                            aria-label={`Disminuir ${displayName}`}
                            onClick={() => updateCartQty(item.key, -1)}
                          >
                            <Minus size={14} aria-hidden="true" />
                          </button>
                          <span className="num">{item.quantity}</span>
                          <button
                            type="button"
                            aria-label={`Aumentar ${displayName}`}
                            onClick={() => updateCartQty(item.key, 1)}
                          >
                            <Plus size={14} aria-hidden="true" />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="icon-remove"
                          aria-label={`Eliminar ${displayName}`}
                          onClick={() => removeCartItem(item.key)}
                        >
                          <Trash2 size={15} aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="drawer-form-section">
                <h3>Datos para tu domicilio en Bogotá</h3>
                <p className="drawer-form-hint">
                  Son los 4 datos que pide La Galletería para despachar más rápido por WhatsApp. El
                  valor del domicilio se confirma según tu localidad y barrio.
                </p>

                <div className="form-grid">
                  <label className="form-field">
                    <span>Nombre</span>
                    <input
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      placeholder="Ej. Laura Gómez"
                      value={customer.name}
                      onChange={(e) => updateCustomer({ name: e.target.value })}
                    />
                  </label>

                  <label className="form-field">
                    <span>Número de celular</span>
                    <input
                      type="tel"
                      required
                      minLength={7}
                      autoComplete="tel"
                      placeholder="Ej. 310 555 0192"
                      value={customer.phone}
                      onChange={(e) => updateCustomer({ phone: e.target.value })}
                    />
                  </label>

                  <label className="form-field">
                    <span>Localidad</span>
                    <select
                      value={customer.localidad}
                      onChange={(e) => updateCustomer({ localidad: e.target.value })}
                    >
                      {BOGOTA_LOCALIDADES.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="form-field">
                    <span>Barrio</span>
                    <input
                      type="text"
                      placeholder="Ej. Quinta Camacho"
                      value={customer.barrio}
                      onChange={(e) => updateCustomer({ barrio: e.target.value })}
                    />
                  </label>

                  <label className="form-field form-field-full">
                    <span>Dirección exacta</span>
                    <input
                      type="text"
                      required
                      minLength={4}
                      autoComplete="street-address"
                      placeholder="Ej. Cra 11 # 69-24 Apto 402"
                      value={customer.address}
                      onChange={(e) => updateCustomer({ address: e.target.value })}
                    />
                  </label>

                  <label className="form-field form-field-full">
                    <span>Notas opcionales</span>
                    <input
                      type="text"
                      placeholder="Ej. Dejar en portería / mensaje de regalo"
                      value={customer.notes}
                      onChange={(e) => updateCustomer({ notes: e.target.value })}
                    />
                  </label>
                </div>

                <details className="wa-preview-details">
                  <summary>Ver mensaje formateado para WhatsApp</summary>
                  <pre className="wa-preview-pre">{whatsappMessage}</pre>
                </details>
              </div>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer-footer">
            <div className="drawer-totals">
              <div>
                <span>Subtotal productos</span>
                <strong className="num">{formatCOP(subtotal)}</strong>
              </div>
              <div className="drawer-total-shipping">
                <span>Domicilio en Bogotá</span>
                <span>Por confirmar según barrio</span>
              </div>
            </div>

            <div className="drawer-cta-row">
              <button
                type="button"
                className="btn btn-outline"
                onClick={handleCopy}
                title="Copiar texto del pedido"
              >
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                {copied ? 'Copiado' : 'Copiar'}
              </button>

              <a
                href={isFormReady ? whatsappUrl : undefined}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-primary drawer-send-btn ${!isFormReady ? 'is-disabled' : ''}`}
                aria-disabled={!isFormReady}
                onClick={(e) => {
                  if (!isFormReady) e.preventDefault();
                }}
              >
                <MessageCircle size={18} aria-hidden="true" />
                {needsMoreCookies
                  ? `Faltan ${cookiesMissing} galletas`
                  : !isFormReady
                  ? 'Completa nombre, dirección y celular'
                  : 'Enviar pedido por WhatsApp'}
              </a>
            </div>

            <p className="drawer-legal-note">
              Al enviar tu pedido aceptas nuestros{' '}
              <Link to="/terminos" onClick={closeDrawer}>
                Términos y Condiciones
              </Link>
              .
            </p>
          </div>
        )}
      </div>
    </dialog>
  );
};
