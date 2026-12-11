import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Minus, Plus, RotateCcw, ShoppingBag, Sparkles } from 'lucide-react';
import {
  formatCOP,
  NEW_YORK_COOKIES,
  SUPER_COMBOS,
  type SuperCombo,
} from '../data/catalog';

interface ComboBuilderProps {
  onAddCombo: (combo: SuperCombo, flavors: Record<string, number>) => void;
  onAddSinglePistacho: () => void;
  onOpenBag?: () => void;
  hideHeader?: boolean;
}

const ELIGIBLE_COOKIES = NEW_YORK_COOKIES.filter((c) => !c.excludedFromCombo);

export const ComboBuilder: React.FC<ComboBuilderProps> = ({
  onAddCombo,
  onAddSinglePistacho,
  onOpenBag,
  hideHeader = false,
}) => {
  const [selectedComboId, setSelectedComboId] = useState<string>('combo-4');
  const [flavors, setFlavors] = useState<Record<string, number>>({});
  const [justAdded, setJustAdded] = useState(false);

  const pickerRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const selectedCombo = useMemo(
    () => SUPER_COMBOS.find((c) => c.id === selectedComboId) ?? SUPER_COMBOS[0],
    [selectedComboId]
  );

  const currentCount = useMemo(
    () => Object.values(flavors).reduce((sum, n) => sum + n, 0),
    [flavors]
  );

  const remaining = Math.max(0, selectedCombo.count - currentCount);

  const handleComboSwitch = (combo: SuperCombo) => {
    setSelectedComboId(combo.id);
    if (currentCount > combo.count) {
      const next: Record<string, number> = {};
      let used = 0;
      for (const [name, qty] of Object.entries(flavors)) {
        if (used >= combo.count) break;
        const take = Math.min(qty, combo.count - used);
        if (take > 0) {
          next[name] = take;
          used += take;
        }
      }
      setFlavors(next);
    }

    // On mobile, ensure the flavor picker header is cleanly visible if off-screen
    if (window.innerWidth <= 900 && pickerRef.current) {
      const rect = pickerRef.current.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.55 || rect.top < 74) {
        pickerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const adjustFlavor = (cookieName: string, delta: number) => {
    setFlavors((prev) => {
      const curr = prev[cookieName] ?? 0;
      const nextQty = curr + delta;
      if (nextQty < 0) return prev;
      const total = Object.values(prev).reduce((sum, n) => sum + n, 0);
      if (delta > 0 && total >= selectedCombo.count) return prev;
      const updated = { ...prev, [cookieName]: nextQty };
      if (nextQty === 0) delete updated[cookieName];
      return updated;
    });
  };

  const autoFillFavorites = () => {
    const favorites = [
      'Nutella',
      'Red Velvet',
      'Arequipe Queso',
      'Chocomasmello',
      'Nuteramo',
      'Oreo',
      'Queso con Bocadillo',
      'Arequipe y Canela',
    ];
    const next = { ...flavors };
    let total = Object.values(next).reduce((s, n) => s + n, 0);
    let idx = 0;
    while (total < selectedCombo.count) {
      const pick = favorites[idx % favorites.length];
      next[pick] = (next[pick] ?? 0) + 1;
      total += 1;
      idx += 1;
    }
    setFlavors(next);
  };

  const clearSelection = () => {
    setFlavors({});
  };

  const handleSubmit = () => {
    if (currentCount !== selectedCombo.count) return;
    onAddCombo(selectedCombo, flavors);
    setJustAdded(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setJustAdded(false), 2400);
  };

  const isReady = remaining === 0;

  return (
    <section id="combos" className="section-band section-parchment combo-section">
      <div className="container">
        {!hideHeader && (
          <div className="section-head">
            <div>
              <h2>Super Combos para compartir</h2>
              <p className="section-script">Arma tu caja en segundos</p>
            </div>
            <p className="section-aside">
              Envíos en Bogotá con mínimo 3 galletas. Los combos aplican para los 11 sabores de{' '}
              <strong className="num">$8.000</strong> (la de Pistacho de{' '}
              <strong className="num">$9.000</strong> se pide individual).
            </p>
          </div>
        )}

        <div className="combo-layout">
          <div
            className="combo-tiers"
            role="radiogroup"
            aria-label="Elige el tamaño de tu Super Combo"
          >
            {SUPER_COMBOS.map((combo) => {
              const active = combo.id === selectedCombo.id;
              return (
                <button
                  key={combo.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => handleComboSwitch(combo)}
                  className={`combo-tier-btn ${active ? 'is-active' : ''}`}
                >
                  <div className="combo-tier-top">
                    <span className="combo-tier-count num">{combo.count} galletas</span>
                    <span className="price-pill num">{formatCOP(combo.price)}</span>
                  </div>
                  <strong className="combo-tier-name">{combo.name}</strong>
                  <span className="combo-tier-note">{combo.note}</span>
                </button>
              );
            })}
          </div>

          <div ref={pickerRef} className="combo-picker-panel">
            {/* STICKY PROGRESS + PRIMARY CTA BAR (always reachable on mobile without scrolling to bottom) */}
            <div className="combo-sticky-bar">
              <div className="combo-sticky-info">
                <div className="combo-sticky-title-row">
                  <h3>
                    {selectedCombo.name}{' '}
                    <span className="combo-slot-count num">
                      ({currentCount}/{selectedCombo.count})
                    </span>
                  </h3>
                </div>
                <div className="combo-slots-bar" aria-hidden="true">
                  {Array.from({ length: selectedCombo.count }).map((_, i) => (
                    <span
                      key={i}
                      className={`combo-slot-dot ${i < currentCount ? 'is-filled' : ''}`}
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                className={`btn btn-primary combo-top-cta ${!isReady ? 'is-pending' : ''}`}
                disabled={!isReady}
                onClick={handleSubmit}
              >
                {justAdded ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    Agregado
                  </>
                ) : isReady ? (
                  <>
                    <ShoppingBag size={16} aria-hidden="true" />
                    Agregar · <span className="num">{formatCOP(selectedCombo.price)}</span>
                  </>
                ) : (
                  <span className="num">
                    {remaining === 1 ? 'Falta 1 galleta' : `Faltan ${remaining}`}
                  </span>
                )}
              </button>
            </div>

            <div className="combo-quick-actions">
              {remaining > 0 && (
                <button
                  type="button"
                  className="btn btn-ghost-sm"
                  onClick={autoFillFavorites}
                >
                  <Sparkles size={15} aria-hidden="true" />
                  Completar con favoritas
                </button>
              )}

              {currentCount > 0 && (
                <button
                  type="button"
                  className="btn btn-outline-sm"
                  onClick={clearSelection}
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  Limpiar
                </button>
              )}

              {justAdded && onOpenBag && (
                <button type="button" className="text-link combo-open-bag" onClick={onOpenBag}>
                  Ver mi bolsa →
                </button>
              )}
            </div>

            <div className="combo-flavor-grid">
              {ELIGIBLE_COOKIES.map((cookie) => {
                const qty = flavors[cookie.name] ?? 0;
                const full = currentCount >= selectedCombo.count;
                return (
                  <div
                    key={cookie.id}
                    className={`combo-flavor-row ${qty > 0 ? 'is-selected' : ''}`}
                  >
                    <img src={cookie.image} alt={cookie.name} loading="lazy" />
                    <div className="combo-flavor-meta">
                      <span className="combo-flavor-name">{cookie.name}</span>
                      {cookie.colombian && (
                        <span className="combo-flavor-sub">Sabor colombiano</span>
                      )}
                    </div>
                    <div className="stepper">
                      <button
                        type="button"
                        aria-label={`Quitar ${cookie.name} del combo`}
                        disabled={qty === 0}
                        onClick={() => adjustFlavor(cookie.name, -1)}
                      >
                        <Minus size={14} aria-hidden="true" />
                      </button>
                      <span className="num">{qty}</span>
                      <button
                        type="button"
                        aria-label={`Agregar ${cookie.name} al combo`}
                        disabled={full}
                        onClick={() => adjustFlavor(cookie.name, 1)}
                      >
                        <Plus size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="combo-picker-footer">
              <div className="combo-summary-text">
                {isReady ? (
                  <span>
                    Caja lista: <strong>{selectedCombo.name}</strong> ·{' '}
                    <strong className="num">{formatCOP(selectedCombo.price)}</strong>
                  </span>
                ) : (
                  <span>
                    Elige <strong>{remaining}</strong>{' '}
                    {remaining === 1 ? 'galleta más' : 'galletas más'} para completar tu caja.
                  </span>
                )}
              </div>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!isReady}
                onClick={handleSubmit}
              >
                {justAdded ? (
                  <>
                    <Check size={17} aria-hidden="true" />
                    Combo agregado
                  </>
                ) : (
                  <>
                    <ShoppingBag size={17} aria-hidden="true" />
                    Agregar {selectedCombo.name}
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="combo-pistacho-callout">
            <div>
              <strong>¿Antojo de Pistacho?</strong>
              <span>
                Edición especial ·{' '}
                <span className="num" style={{ whiteSpace: 'nowrap' }}>
                  $9.000 c/u
                </span>{' '}
                · No incluida en combos.
              </span>
            </div>
            <button type="button" className="btn btn-outline-sm" onClick={onAddSinglePistacho}>
              <Plus size={15} aria-hidden="true" />
              Sumar Pistacho
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
