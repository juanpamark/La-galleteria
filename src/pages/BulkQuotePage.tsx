import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Gift, MessageCircle, Sparkles } from 'lucide-react';
import {
  BOGOTA_LOCALIDADES,
  DISPLAY_PHONE,
  EVENT_TIERS,
  EVENT_TYPES,
  NEW_YORK_COOKIES,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import {
  type EventQuoteDetails,
  formatWhatsAppQuoteMessage,
} from '../types/order';

const QUICK_QUANTITIES = [12, 24, 36, 50, 100];

export const BulkQuotePage: React.FC = () => {
  const [quote, setQuote] = useState<EventQuoteDetails>({
    name: '',
    phone: '',
    eventType: EVENT_TYPES[0],
    eventDate: '',
    cookieCount: 24,
    includePistacho: false,
    galletortaCount: 0,
    cuchareableCount: 0,
    flavorPreference: 'surtido',
    selectedFlavors: ['Nutella', 'Red Velvet', 'Arequipe Queso'],
    localidad: BOGOTA_LOCALIDADES[0],
    notes: '',
  });
  const [copied, setCopied] = useState(false);

  const updateQuote = (patch: Partial<EventQuoteDetails>) => {
    setQuote((prev) => ({ ...prev, ...patch }));
  };

  const toggleFlavor = (name: string) => {
    setQuote((prev) => {
      const exists = prev.selectedFlavors.includes(name);
      const next = exists
        ? prev.selectedFlavors.filter((f) => f !== name)
        : [...prev.selectedFlavors, name];
      return { ...prev, selectedFlavors: next };
    });
  };

  const message = formatWhatsAppQuoteMessage(quote);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  const isReady =
    quote.name.trim().length > 1 &&
    quote.phone.trim().length >= 7 &&
    quote.cookieCount >= 12;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="inner-page">
      <section className="page-hero-band">
        <div className="container page-hero-inner">
          <div>
            <h1>Eventos, empresas y pedidos grandes</h1>
            <p className="section-script">Cotiza tus galletas a la medida</p>
            <p className="page-hero-lead">
              Cumpleaños, reuniones de oficina, regalos corporativos, bodas o mesas dulces en
              Bogotá. Cuéntanos los detalles de tu evento y te respondemos con disponibilidad y
              cotización directa por WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="page-band">
        <div className="container">
          <div className="event-tiers-grid" aria-label="Formatos recomendados para eventos">
            {EVENT_TIERS.map((tier) => {
              const active = quote.cookieCount === tier.defaultCount;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => updateQuote({ cookieCount: tier.defaultCount })}
                  className={`event-tier-card ${active ? 'is-active' : ''}`}
                >
                  <div className="event-tier-top">
                    <Gift size={18} aria-hidden="true" />
                    <span className="num">{tier.quantityLabel}</span>
                  </div>
                  <h3>{tier.name}</h3>
                  <p>{tier.idealFor}</p>
                  <ul>
                    {tier.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>

          <div className="quote-layout">
            <form
              className="quote-form-card"
              onSubmit={(e) => {
                e.preventDefault();
                if (isReady) {
                  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
                }
              }}
            >
              <h2>Cuéntanos sobre tu evento</h2>
              <p className="quote-form-sub">
                Sin compromiso ni pagos en línea: enviamos tu solicitud ordenada al WhatsApp{' '}
                <strong className="num">{DISPLAY_PHONE}</strong>.
              </p>

              <div className="form-grid">
                <label className="form-field">
                  <span>Tipo de evento</span>
                  <select
                    value={quote.eventType}
                    onChange={(e) => updateQuote({ eventType: e.target.value })}
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="form-field">
                  <span>Fecha tentativa</span>
                  <input
                    type="date"
                    value={quote.eventDate}
                    onChange={(e) => updateQuote({ eventDate: e.target.value })}
                  />
                </label>

                <div className="form-field form-field-full">
                  <span>Cantidad estimada de New York Cookies</span>
                  <div className="quick-qty-row">
                    {QUICK_QUANTITIES.map((num) => (
                      <button
                        key={num}
                        type="button"
                        className={`flavor-chip num ${quote.cookieCount === num ? 'is-active' : ''}`}
                        onClick={() => updateQuote({ cookieCount: num })}
                      >
                        {num} galletas
                      </button>
                    ))}
                    <input
                      type="number"
                      min={12}
                      max={1000}
                      aria-label="Cantidad personalizada de galletas"
                      className="custom-qty-input num"
                      value={quote.cookieCount}
                      onChange={(e) =>
                        updateQuote({ cookieCount: Math.max(12, Number(e.target.value) || 12) })
                      }
                    />
                  </div>
                </div>

                <label className="form-field">
                  <span>Galletortas adicionales (opcional)</span>
                  <input
                    type="number"
                    min={0}
                    max={50}
                    value={quote.galletortaCount}
                    onChange={(e) =>
                      updateQuote({ galletortaCount: Math.max(0, Number(e.target.value) || 0) })
                    }
                  />
                </label>

                <label className="form-field">
                  <span>Cuchareables 5 oz (opcional)</span>
                  <input
                    type="number"
                    min={0}
                    max={200}
                    value={quote.cuchareableCount}
                    onChange={(e) =>
                      updateQuote({
                        cuchareableCount: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                  />
                </label>

                <div className="form-field form-field-full">
                  <label className="extra-filling-toggle">
                    <input
                      type="checkbox"
                      checked={quote.includePistacho}
                      onChange={(e) => updateQuote({ includePistacho: e.target.checked })}
                    />
                    <span>Incluir galletas edición especial de Pistacho en la cotización</span>
                  </label>
                </div>

                <div className="form-field form-field-full">
                  <span>Preferencia de sabores</span>
                  <div className="flavor-mode-row">
                    <button
                      type="button"
                      className={`flavor-chip ${
                        quote.flavorPreference === 'surtido' ? 'is-active' : ''
                      }`}
                      onClick={() => updateQuote({ flavorPreference: 'surtido' })}
                    >
                      <Sparkles size={14} aria-hidden="true" /> Surtido de las más pedidas
                    </button>
                    <button
                      type="button"
                      className={`flavor-chip ${
                        quote.flavorPreference === 'personalizado' ? 'is-active' : ''
                      }`}
                      onClick={() => updateQuote({ flavorPreference: 'personalizado' })}
                    >
                      Elegir sabores específicos
                    </button>
                  </div>

                  {quote.flavorPreference === 'personalizado' && (
                    <div className="flavor-chip-grid quote-flavor-picker">
                      {NEW_YORK_COOKIES.map((cookie) => {
                        const selected = quote.selectedFlavors.includes(cookie.name);
                        return (
                          <button
                            key={cookie.id}
                            type="button"
                            className={`flavor-chip ${selected ? 'is-active' : ''}`}
                            onClick={() => toggleFlavor(cookie.name)}
                          >
                            {cookie.name}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <label className="form-field">
                  <span>Tu nombre o empresa</span>
                  <input
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    placeholder="Ej. Andrea Martínez"
                    value={quote.name}
                    onChange={(e) => updateQuote({ name: e.target.value })}
                  />
                </label>

                <label className="form-field">
                  <span>Celular de contacto</span>
                  <input
                    type="tel"
                    required
                    minLength={7}
                    autoComplete="tel"
                    placeholder="Ej. 310 555 0192"
                    value={quote.phone}
                    onChange={(e) => updateQuote({ phone: e.target.value })}
                  />
                </label>

                <label className="form-field form-field-full">
                  <span>Localidad de entrega en Bogotá</span>
                  <select
                    value={quote.localidad}
                    onChange={(e) => updateQuote({ localidad: e.target.value })}
                  >
                    {BOGOTA_LOCALIDADES.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="form-field form-field-full">
                  <span>Notas o requerimientos especiales</span>
                  <input
                    type="text"
                    placeholder="Ej. Empaque individual, horario de entrega, mensaje para tarjeta..."
                    value={quote.notes}
                    onChange={(e) => updateQuote({ notes: e.target.value })}
                  />
                </label>
              </div>
            </form>

            <aside className="quote-summary-card">
              <h3>Resumen de tu solicitud</h3>
              <p className="quote-summary-hint">
                Nuestro equipo revisa tu solicitud y te responde con cotización formal y
                disponibilidad según fecha y cantidad.
              </p>

              <pre className="wa-live-preview">{message}</pre>

              <div className="quote-cta-stack">
                <a
                  href={isReady ? whatsappUrl : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn btn-primary ${!isReady ? 'is-disabled' : ''}`}
                  aria-disabled={!isReady}
                  onClick={(e) => {
                    if (!isReady) e.preventDefault();
                  }}
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  {isReady ? 'Solicitar cotización por WhatsApp' : 'Completa nombre y celular'}
                </a>

                <button type="button" className="btn btn-outline" onClick={handleCopy}>
                  {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  {copied ? 'Solicitud copiada' : 'Copiar texto de cotización'}
                </button>
              </div>

              <p className="drawer-legal-note">
                Al solicitar tu cotización aceptas nuestros{' '}
                <Link to="/terminos">Términos y Condiciones</Link>.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};
