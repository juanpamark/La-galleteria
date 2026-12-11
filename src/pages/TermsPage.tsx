import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { DISPLAY_PHONE, SOCIAL_HANDLE, WHATSAPP_NUMBER } from '../data/catalog';
import {
  DELIVERY_ISSUE_WINDOW_HOURS,
  LAST_LEGAL_UPDATE,
  LEGAL_BRAND_NAME,
  LEGAL_CITY,
  LEGAL_CONTACT_EMAIL,
  LEGAL_PROVIDER_ID,
  LEGAL_PROVIDER_NAME,
  SIC_URL,
} from '../data/legal';

export const TermsPage: React.FC = () => {
  const providerIdentity = [
    LEGAL_PROVIDER_NAME ? `operado por ${LEGAL_PROVIDER_NAME}` : '',
    LEGAL_PROVIDER_ID ? `(${LEGAL_PROVIDER_ID})` : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="inner-page">
      <section className="page-hero-band">
        <div className="container page-hero-inner">
          <div>
            <h1>Términos y Condiciones</h1>
            <p className="section-script">Transparencia en cada pedido</p>
            <p className="page-hero-lead">
              Condiciones de compra, entregas a domicilio en Bogotá, garantía de alimentos
              perecederos y canales de PQRS de {LEGAL_BRAND_NAME} ({SOCIAL_HANDLE}).
            </p>
          </div>
          <Link to="/#menu" className="btn btn-outline">
            Volver al menú
          </Link>
        </div>
      </section>

      <section className="page-band">
        <div className="container terms-layout">
          <article className="terms-document">
            <section className="terms-section">
              <h2>1. Identificación del proveedor y cobertura</h2>
              <p>
                Este sitio web pertenece al establecimiento comercial{' '}
                <strong>{LEGAL_BRAND_NAME}</strong>
                {providerIdentity ? `, ${providerIdentity}` : ''}, con domicilio operativo en{' '}
                <strong>{LEGAL_CITY}</strong>, línea oficial de atención y pedidos por WhatsApp{' '}
                <strong className="num">{DISPLAY_PHONE}</strong>
                {LEGAL_CONTACT_EMAIL ? (
                  <>
                    {' '}
                    y correo electrónico{' '}
                    <a href={`mailto:${LEGAL_CONTACT_EMAIL}`} className="text-link">
                      {LEGAL_CONTACT_EMAIL}
                    </a>
                  </>
                ) : null}
                .
              </p>
              <p>
                Operamos con pedidos exclusivamente a domicilio en Bogotá y zonas aledañas sujetas a
                cobertura. No contamos con punto físico de atención presencial; cada producto se
                hornea y prepara sobre pedido para entregarlo fresco en la dirección indicada por el
                cliente.
              </p>
            </section>

            <section className="terms-section">
              <h2>2. Formalización de pedidos por WhatsApp</h2>
              <p>
                Este sitio web funciona como catálogo y herramienta para seleccionar sabores, combos
                y cotizaciones que se envían de forma ordenada a nuestra línea oficial de WhatsApp (
                <strong className="num">{DISPLAY_PHONE}</strong>). Ningún pedido ni cotización se
                considera confirmado ni perfeccionado hasta recibir respuesta expresa de nuestro
                equipo validando disponibilidad, valor del domicilio y ventana de entrega.
              </p>
            </section>

            <section className="terms-section">
              <h2>3. Pedido mínimo, precios y Super Combos</h2>
              <ul>
                <li>
                  Los precios publicados están expresados en pesos colombianos (COP) y corresponden
                  únicamente al valor de los productos (no incluyen domicilio).
                </li>
                <li>
                  Para envíos de galletas individuales aplica un pedido mínimo de{' '}
                  <strong>3 galletas</strong>. También puedes realizar pedidos eligiendo un Super
                  Combo, Galletorta o Cuchareables.
                </li>
                <li>
                  Los <strong>Super Combos</strong> (4, 6 y 8 galletas) aplican exclusivamente para
                  los sabores de <span className="num">$8.000</span>. La galleta edición especial
                  de <strong>Pistacho</strong> (<span className="num">$9.000</span>) se adquiere de
                  forma individual y puede sumarse a cualquier pedido.
                </li>
                <li>
                  En la <strong>Galletorta</strong> (<span className="num">$35.000</span>), el
                  relleno extra es opcional con un costo adicional de{' '}
                  <span className="num">$4.000</span>.
                </li>
              </ul>
            </section>

            <section className="terms-section">
              <h2>4. Domicilios y responsabilidad en la entrega</h2>
              <p>
                El costo del envío depende de la localidad y barrio de destino en Bogotá y se
                informa por WhatsApp antes de confirmar el despacho. El cliente es responsable de
                suministrar una dirección exacta, barrio, referencias de entrega y un número de
                celular activo para coordinar la recepción.
              </p>
            </section>

            <section className="terms-section">
              <h2>5. Perecederos, excepción al derecho de retracto, alérgenos y novedades</h2>
              <p>
                Nuestros productos son alimentos artesanales y perecederos elaborados con harina de
                trigo (gluten), lácteos, mantequilla y huevo, y se preparan en un espacio donde se
                manipulan frutos secos como <strong>maní, pistacho, avellanas y almendras</strong>.
              </p>
              <p>
                De conformidad con el artículo 47 de la Ley 1480 de 2011 (Estatuto del Consumidor),
                por tratarse de bienes perecederos preparados bajo pedido no aplica el derecho de
                retracto ni cambios o devoluciones una vez entregados en buen estado.
              </p>
              <p>
                Si al recibir tu pedido encuentras alguna novedad de calidad, producto incompleto o
                daño durante el transporte, debes reportarlo dentro de las primeras{' '}
                <strong>{DELIVERY_ISSUE_WINDOW_HOURS} horas</strong> siguientes a la recepción a
                través de nuestro WhatsApp oficial (<strong className="num">{DISPLAY_PHONE}</strong>
                ), adjuntando evidencia fotográfica o en video para validar la garantía y darte una
                solución oportuna.
              </p>
            </section>

            <section className="terms-section">
              <h2>6. Eventos, empresas y pedidos grandes</h2>
              <p>
                Las solicitudes enviadas desde la sección de cotización para eventos o pedidos al
                por mayor están sujetas a disponibilidad de producción y agenda. Las condiciones de
                reserva, anticipo y entrega programada se acuerdan directamente por WhatsApp según
                la fecha y volumen solicitado.
              </p>
            </section>

            <section className="terms-section" id="pqrs">
              <h2>7. Canales de PQRS y protección al consumidor</h2>
              <p>
                En cumplimiento del artículo 50 de la Ley 1480 de 2011, disponemos de atención
                directa para Peticiones, Quejas, Reclamos y Sugerencias (PQRS) a través de nuestra
                línea oficial de WhatsApp <strong className="num">{DISPLAY_PHONE}</strong>
                {LEGAL_CONTACT_EMAIL ? (
                  <>
                    {' '}
                    y del correo electrónico{' '}
                    <a href={`mailto:${LEGAL_CONTACT_EMAIL}`} className="text-link">
                      {LEGAL_CONTACT_EMAIL}
                    </a>
                  </>
                ) : null}
                . Las PQRS formales serán atendidas dentro de los plazos legales vigentes (hasta 15
                días hábiles).
              </p>
              <p>
                Para información sobre tus derechos como consumidor en Colombia o radicación de
                quejas ante la autoridad competente, puedes consultar la{' '}
                <a
                  href={SIC_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Superintendencia de Industria y Comercio (www.sic.gov.co)
                </a>
                .
              </p>
            </section>

            <section className="terms-section" id="datos">
              <h2>8. Tratamiento de datos personales</h2>
              <p>
                El uso de tus datos de contacto y entrega se rige por la Ley 1581 de 2012 y el
                Decreto 1377 de 2013. Puedes consultar en detalle cómo tratamos tu información, tus
                derechos de Habeas Data y los canales para ejercerlos en nuestra{' '}
                <Link to="/privacidad" className="text-link">
                  Política de Tratamiento de Datos Personales
                </Link>
                .
              </p>
              <p className="terms-updated-note">Última actualización: {LAST_LEGAL_UPDATE}.</p>
            </section>
          </article>

          <aside className="terms-aside">
            <div className="terms-summary-box">
              <ShieldCheck size={24} aria-hidden="true" />
              <h3>Atención directa y PQRS</h3>
              <p>
                ¿Tienes alguna duda sobre un pedido, alérgenos o garantías? Escríbenos directo y te
                respondemos de forma personalizada.
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                WhatsApp {DISPLAY_PHONE}
              </a>
              <Link to="/privacidad" className="text-link">
                Ver Política de Tratamiento de Datos →
              </Link>
              <a
                href={SIC_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="terms-sic-link"
              >
                Superintendencia de Industria y Comercio (SIC)
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
