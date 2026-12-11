import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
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
  suggestLocalidadFromBarrio,
  UNKNOWN_LOCALIDAD,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import { useStore } from '../context/store';
import { formatWhatsAppOrderMessage } from '../types/order';

function countDigits(value: string): number {
  return value.replace(/\D/g, '').length;
}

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
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const addressRef = useRef<HTMLInputElement | null>(null);

  const [validationHint, setValidationHint] = useState<string | null>(null);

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

  const hasValidName = customer.name.trim().length >= 2;
  const hasValidPhone = countDigits(customer.phone) >= 7;
  const hasValidAddress = customer.address.trim().length >= 4;

  const isFormReady =
    cart.length > 0 &&
    !needsMoreCookies &&
    hasValidName &&
    hasValidPhone &&
    hasValidAddress;

  const handleFieldChange = (patch: Partial<typeof customer>) => {
    updateCustomer(patch);
    if (validationHint) setValidationHint(null);
  };

  const handleSendOrder = () => {
    if (needsMoreCookies) {
      setValidationHint(
        cookiesMissing === 1
          ? 'Agrega 1 galleta más para completar el mínimo de 3 galletas.'
          : `Agrega ${cookiesMissing} galletas más para completar el mínimo de 3 galletas.`
      );
      bodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (!hasValidName) {
      setValidationHint('Ingresa tu nombre para continuar con el pedido.');
      nameRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      nameRef.current?.focus();
      return;
    }

    if (!hasValidPhone) {
      setValidationHint('Ingresa un número de celular válido (mínimo 7 dígitos).');
      phoneRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      phoneRef.current?.focus();
      return;
    }

    if (!hasValidAddress) {
      setValidationHint('Ingresa tu dirección exacta de entrega en Bogotá.');
      addressRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      addressRef.current?.focus();
      return;
    }

    setValidationHint(null);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const suggestedLocalidad =
    customer.localidad === UNKNOWN_LOCALIDAD
      ? suggestLocalidadFromBarrio(customer.barrio)
      : null;

  const quickSuggestions = NEW_YORK_COOKIES.slice(0, 3);

  const missingCookiesLabel =
    cookiesMissing === 1
      ? 'Falta 1 galleta para el envío'
      : `Faltan ${cookiesMissing} galletas para el envío`;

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
              Solo domicilios en Bogotá · WhatsApp{' '}
              <span className="num" style={{ whiteSpace: 'nowrap' }}>
                {DISPLAY_PHONE}
              </span>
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

        <div ref={bodyRef} className="drawer-body">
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
                  Completa tus datos de entrega para despachar rápido por WhatsApp. El valor del
                  domicilio se confirma según tu localidad y barrio.
                </p>

                <div className="form-grid">
                  <label className="form-field">
                    <span>Nombre</span>
                    <input
                      ref={nameRef}
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      placeholder="Ej. Laura Gómez"
                      value={customer.name}
                      onChange={(e) => handleFieldChange({ name: e.target.value })}
                    />
                  </label>

                  <label className="form-field">
                    <span>Número de celular</span>
                    <input
                      ref={phoneRef}
                      type="tel"
                      inputMode="tel"
                      required
                      minLength={7}
                      autoComplete="tel"
                      placeholder="Ej. 310 555 0192"
                      value={customer.phone}
                      onChange={(e) => handleFieldChange({ phone: e.target.value })}
                    />
                  </label>

                  <label className="form-field">
                    <span>Localidad</span>
                    <select
                      value={customer.localidad}
                      onChange={(e) => handleFieldChange({ localidad: e.target.value })}
                    >
                      <option value={UNKNOWN_LOCALIDAD}>{UNKNOWN_LOCALIDAD}</option>
                      {BOGOTA_LOCALIDADES.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="form-field">
                    <span>
                      Barrio <small className="field-optional">(opcional)</small>
                    </span>
                    <input
                      type="text"
                      placeholder="Ej. Cedritos, Modelia, Galerías..."
                      value={customer.barrio}
                      onChange={(e) => handleFieldChange({ barrio: e.target.value })}
                    />
                  </label>

                  {suggestedLocalidad && (
                    <div className="form-field form-field-full">
                      <button
                        type="button"
                        className="localidad-suggest-chip"
                        onClick={() => handleFieldChange({ localidad: suggestedLocalidad })}
                      >
                        ¿Tu localidad es <strong>{suggestedLocalidad}</strong>? Tocar para elegir
                      </button>
                    </div>
                  )}

                  <label className="form-field form-field-full">
                    <span>Dirección exacta</span>
                    <input
                      ref={addressRef}
                      type="text"
                      required
                      minLength={4}
                      autoComplete="street-address"
                      placeholder="Ej. Cra 11 # 69-24 Apto 402"
                      value={customer.address}
                      onChange={(e) => handleFieldChange({ address: e.target.value })}
                    />
                  </label>

                  <label className="form-field form-field-full">
                    <span>
                      Notas opcionales <small className="field-optional">(opcional)</small>
                    </span>
                    <input
                      type="text"
                      placeholder="Ej. Dejar en portería, torre/apto o indicación de entrega"
                      value={customer.notes}
                      onChange={(e) => handleFieldChange({ notes: e.target.value })}
                    />
                  </label>
                </div>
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

            {validationHint && (
              <p className="drawer-validation-msg" role="alert">
                {validationHint}
              </p>
            )}

            <button
              type="button"
              className={`btn btn-primary drawer-send-btn ${!isFormReady ? 'is-pending-cta' : ''}`}
              onClick={handleSendOrder}
            >
              <MessageCircle size={18} aria-hidden="true" />
              {needsMoreCookies ? missingCookiesLabel : 'Enviar pedido por WhatsApp'}
            </button>

            <p className="drawer-legal-note">
              Al enviar tu pedido aceptas nuestros{' '}
              <Link to="/terminos" onClick={closeDrawer}>
                Términos y Condiciones
              </Link>{' '}
              y la{' '}
              <Link to="/privacidad" onClick={closeDrawer}>
                Política de Datos
              </Link>
              .
            </p>
          </div>
        )}
      </div>
    </dialog>
  );
};
