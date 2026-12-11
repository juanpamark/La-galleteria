import React from 'react';
import { Link } from 'react-router-dom';
import { ComboBuilder } from '../components/ComboBuilder';
import { NEW_YORK_COOKIES } from '../data/catalog';
import { useStore } from '../context/store';

export const CombosPage: React.FC = () => {
  const { addCombo, addProduct, openDrawer } = useStore();

  const handleAddPistacho = () => {
    const pistacho = NEW_YORK_COOKIES.find((c) => c.id === 'pistacho');
    if (pistacho) addProduct(pistacho, 1);
  };

  return (
    <div className="inner-page">
      <section className="page-hero-band page-hero-compact-mobile">
        <div className="container page-hero-inner">
          <div>
            <h1>Super Combos de galletas</h1>
            <p className="section-script">Arma tu caja de 4, 6 u 8 sabores</p>
            <p className="page-hero-lead">
              Elige el tamaño de tu caja y combínala con cualquiera de nuestros 11 sabores de $8.000.
              Se hornean al momento y llegan directas a tu puerta en Bogotá.
            </p>
          </div>
          <Link to="/cotizar" className="text-link combos-bulk-link">
            ¿Buscas más de 12 galletas? Cotizar evento →
          </Link>
        </div>
      </section>

      <ComboBuilder
        onAddCombo={addCombo}
        onAddSinglePistacho={handleAddPistacho}
        onOpenBag={openDrawer}
        hideHeader
      />
    </div>
  );
};
