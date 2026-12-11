import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Gift, MessageCircle, Sparkles } from 'lucide-react';
import {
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

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function countDigits(value: string): number {
  return value.replace(/\D/g, '').length;
}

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
    address: '',
    notes: '',
  });
  const [cookieCountDraft, setCookieCountDraft] = useState<string>('');
  const [validationHint, setValidationHint] = useState<string | null>(null);

  const formRef = useRef<HTMLFormElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const todayIso = getTodayIsoDate();

  const updateQuote = (patch: Partial<EventQuoteDetails>) => {
    setQuote((prev) => ({ ...prev, ...patch }));
    if (validationHint) setValidationHint(null);
  };

  const setPresetCookieCount = (count: number) => {
    updateQuote({ cookieCount: count });
    setCookieCountDraft('');
  };

  const handleTierClick = (defaultCount: number) => {
    updateQuote({ cookieCount: defaultCount });
    setCookieCountDraft(QUICK_QUANTITIES.includes(defaultCount) ? '' : String(defaultCount));
    if (window.innerWidth <= 900 && formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCookieDraftChange = (raw: string) => {
    const cleaned = raw.replace(/\D/g, '').slice(0, 4);
    setCookieCountDraft(cleaned);
    const parsed = Number.parseInt(cleaned, 10);
    if (!Number.isNaN(parsed) && parsed > 0) {
      updateQuote({ cookieCount: parsed });
    }
  };

  const handleCookieDraftBlur = () => {
    if (!cookieCountDraft.trim()) {
      setCookieCountDraft('');
      return;
    }
    const parsed = Number.parseInt(cookieCountDraft, 10);
    if (Number.isNaN(parsed)) {
      setCookieCountDraft('');
      return;
    }
    const clamped = Math.min(1000, Math.max(12, parsed));
    updateQuote({ cookieCount: clamped });
    setCookieCountDraft(QUICK_QUANTITIES.includes(clamped) ? '' : String(clamped));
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

  const effectiveCount = Math.max(12, quote.cookieCount);
  const message = formatWhatsAppQuoteMessage({ ...quote, cookieCount: effectiveCount });
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  const hasValidName = quote.name.trim().length >= 2;
  const hasValidPhone = countDigits(quote.phone) >= 7;
  const isReady = hasValidName && hasValidPhone && effectiveCount >= 12;

  const handleSendQuote = () => {
    if (!hasValidName) {
      setValidationHint('Ingresa tu nombre o empresa para enviar la cotización.');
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

    setValidationHint(null);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const extrasSummary: string[] = [];
  if (quote.includePistacho) extrasSummary.push('Incluir Pistacho');
  if (quote.galletortaCount > 0) {
    extrasSummary.push(
      `${quote.galletortaCount} ${quote.galletortaCount === 1 ? 'Galletorta' : 'Galletortas'}`
    );
  }
  if (quote.cuchareableCount > 0) {
    extrasSummary.push(
      `${quote.cuchareableCount} ${quote.cuchareableCount === 1 ? 'Cuchareable' : 'Cuchareables'}`
    );
  }

  const flavorSummary =
    quote.flavorPreference === 'surtido'
      ? 'Surtido de las más pedidas'
      : quote.selectedFlavors.length > 0
      ? quote.selectedFlavors.join(', ')
      : 'Por definir con asesoría';

  const isCustomQtyActive = cookieCountDraft.trim().length > 0 && !QUICK_QUANTITIES.includes(quote.cookieCount);

  return (
    <div className="inner-page">
      <section className="page-hero-band page-hero-compact-mobile">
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
                  onClick={() => handleTierClick(tier.defaultCount)}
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
              id="cotizar-form"
              ref={formRef}
              className="quote-form-card"
              onSubmit={(e) => {
                e.preventDefault();
                handleSendQuote();
              }}
            >
              <h2>Cuéntanos sobre tu evento</h2>
              <p className="quote-form-sub">
                Sin compromiso ni pagos en línea: enviamos tu solicitud directamente al WhatsApp{' '}
                <strong className="num" style={{ whiteSpace: 'nowrap' }}>
                  {DISPLAY_PHONE}
                </strong>
                .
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
                    min={todayIso}
                    value={quote.eventDate}
                    onChange={(e) => updateQuote({ eventDate: e.target.value })}
                  />
                </label>

                <div className="form-field form-field-full">
                  <span>Cantidad estimada de New York Cookies (mín. 12)</span>
                  <div className="quick-qty-row">
                    {QUICK_QUANTITIES.map((num) => (
                      <button
                        key={num}
                        type="button"
                        className={`flavor-chip num ${
                          !isCustomQtyActive && quote.cookieCount === num ? 'is-active' : ''
                        }`}
                        onClick={() => setPresetCookieCount(num)}
                      >
                        {num} galletas
                      </button>
                    ))}
                    <input
                      type="text"
                      inputMode="numeric"
                      aria-label="Cantidad personalizada de galletas"
                      className={`custom-qty-input num ${isCustomQtyActive ? 'is-custom-active' : ''}`}
                      placeholder="Otra"
                      value={cookieCountDraft}
                      onChange={(e) => handleCookieDraftChange(e.target.value)}
                      onBlur={handleCookieDraftBlur}
                    />
                  </div>
                </div>

                <label className="form-field">
                  <span>Galletortas adicionales (opcional)</span>
                  <input
                    type="number"
                    min={0}
                    max={50}
                    inputMode="numeric"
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
                    inputMode="numeric"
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
                    ref={nameRef}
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
                    ref={phoneRef}
                    type="tel"
                    inputMode="tel"
                    required
                    minLength={7}
                    autoComplete="tel"
                    placeholder="Ej. 310 555 0192"
                    value={quote.phone}
                    onChange={(e) => updateQuote({ phone: e.target.value })}
                  />
                </label>

                <label className="form-field form-field-full">
                  <span>
                    Dirección de entrega <small className="field-optional">(opcional)</small>
                  </span>
                  <input
                    type="text"
                    autoComplete="street-address"
                    placeholder="Ej. Cra 11 # 69-24 o lugar del evento"
                    value={quote.address}
                    onChange={(e) => updateQuote({ address: e.target.value })}
                  />
                </label>

                <label className="form-field form-field-full">
                  <span>
                    Notas o requerimientos especiales{' '}
                    <small className="field-optional">(opcional)</small>
                  </span>
                  <input
                    type="text"
                    placeholder="Ej. Empaque individual, horario de entrega o indicaciones especiales"
                    value={quote.notes}
                    onChange={(e) => updateQuote({ notes: e.target.value })}
                  />
                </label>
              </div>
            </form>

            <aside className="quote-summary-card">
              <h3>Resumen de tu solicitud</h3>
              <p className="quote-summary-hint">
                Nuestro equipo revisa tu solicitud y te responde con disponibilidad y cotización
                personalizada por WhatsApp.
              </p>

              <dl className="quote-summary-list">
                <div>
                  <dt>Evento</dt>
                  <dd>{quote.eventType}</dd>
                </div>
                <div>
                  <dt>Fecha tentativa</dt>
                  <dd className="num">{quote.eventDate || 'Por definir'}</dd>
                </div>
                <div>
                  <dt>Galletas</dt>
                  <dd className="num">{effectiveCount} New York Cookies</dd>
                </div>
                <div>
                  <dt>Sabores</dt>
                  <dd>{flavorSummary}</dd>
                </div>
                {extrasSummary.length > 0 && (
                  <div>
                    <dt>Adicionales</dt>
                    <dd>{extrasSummary.join(' · ')}</dd>
                  </div>
                )}
                <div>
                  <dt>Entrega</dt>
                  <dd>{quote.address.trim() || 'Por definir'}</dd>
                </div>
              </dl>

              {validationHint && (
                <p className="drawer-validation-msg" role="alert">
                  {validationHint}
                </p>
              )}

              <div className="quote-cta-stack">
                <button
                  type="button"
                  className={`btn btn-primary quote-submit-btn ${!isReady ? 'is-pending-cta' : ''}`}
                  onClick={handleSendQuote}
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>Cotizar por WhatsApp</span>
                </button>
              </div>

              <p className="drawer-legal-note">
                Al solicitar tu cotización aceptas nuestros{' '}
                <Link to="/terminos">Términos y Condiciones</Link> y la{' '}
                <Link to="/privacidad">Política de Datos</Link>.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};
