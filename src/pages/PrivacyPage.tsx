import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { DISPLAY_PHONE, SOCIAL_HANDLE, WHATSAPP_NUMBER } from '../data/catalog';
import {
  LAST_LEGAL_UPDATE,
  LEGAL_BRAND_NAME,
  LEGAL_CITY,
  LEGAL_CONTACT_EMAIL,
  LEGAL_PROVIDER_ID,
  LEGAL_PROVIDER_NAME,
  SIC_URL,
} from '../data/legal';

export const PrivacyPage: React.FC = () => {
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
            <h1>Política de Tratamiento de Datos</h1>
            <p className="section-script">Protección de tu información personal</p>
            <p className="page-hero-lead">
              Lineamientos de privacidad y ejercicio de derechos de Habeas Data de{' '}
              {LEGAL_BRAND_NAME} ({SOCIAL_HANDLE}) conforme a la Ley 1581 de 2012 y el Decreto 1377
              de 2013 de Colombia.
            </p>
          </div>
          <Link to="/terminos" className="btn btn-outline">
            Ver Términos y Condiciones
          </Link>
        </div>
      </section>

      <section className="page-band">
        <div className="container terms-layout">
          <article className="terms-document">
            <section className="terms-section">
              <h2>1. Responsable del tratamiento</h2>
              <p>
                El responsable del tratamiento de los datos personales suministrados voluntariamente
                por los clientes es <strong>{LEGAL_BRAND_NAME}</strong>
                {providerIdentity ? `, ${providerIdentity}` : ''}, con domicilio operativo en{' '}
                <strong>{LEGAL_CITY}</strong>, línea oficial de WhatsApp{' '}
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
            </section>

            <section className="terms-section">
              <h2>2. Cómo funciona este sitio web respecto a tus datos</h2>
              <ul>
                <li>
                  <strong>Sin bases de datos en servidor web:</strong> Esta página no almacena tus
                  datos personales en servidores propios, no utiliza cookies publicitarias ni vende
                  o cede información a terceros.
                </li>
                <li>
                  <strong>Almacenamiento local del navegador:</strong> Únicamente guardamos los
                  productos que añades a tu bolsa en el almacenamiento local de tu dispositivo (
                  <code>localStorage</code>) para que no pierdas tu selección mientras navegas. Tus
                  datos de entrega no se persisten en el sitio.
                </li>
                <li>
                  <strong>Envío voluntario por WhatsApp:</strong> La información que diligencias
                  (nombre, celular, dirección, localidad, barrio y detalle del pedido o evento) solo
                  se utiliza para abrir tu conversación directa con {LEGAL_BRAND_NAME} en WhatsApp
                  cuando decides enviar la solicitud.
                </li>
              </ul>
            </section>

            <section className="terms-section">
              <h2>3. Finalidad del tratamiento de los datos recibidos por WhatsApp</h2>
              <p>
                Una vez nos envías voluntariamente tus datos a través de nuestra línea oficial de
                WhatsApp, la información recibida se trata exclusivamente para las siguientes
                finalidades:
              </p>
              <ul>
                <li>
                  <strong>Gestión logística y operativa:</strong> Confirmar disponibilidad, cotizar
                  el domicilio según tu localidad y barrio, coordinar el horneo y realizar la entrega
                  en la dirección indicada.
                </li>
                <li>
                  <strong>Gestión contable y de facturación:</strong> Llevar el registro de ventas,
                  soportes de pago y cumplimiento de obligaciones tributarias aplicables.
                </li>
                <li>
                  <strong>Atención al cliente y PQRS:</strong> Responder inquietudes, validar
                  garantías por novedades en la entrega y atender peticiones, quejas o reclamos.
                </li>
              </ul>
            </section>

            <section className="terms-section">
              <h2>4. Derechos del titular (Art. 8 de la Ley 1581 de 2012)</h2>
              <p>Como titular de tus datos personales tienes derecho a:</p>
              <ul>
                <li>
                  <strong>Conocer, actualizar y rectificar</strong> tus datos personales frente a{' '}
                  {LEGAL_BRAND_NAME}.
                </li>
                <li>
                  <strong>Solicitar prueba de la autorización</strong> otorgada para el tratamiento
                  de tus datos.
                </li>
                <li>
                  <strong>Ser informado</strong> sobre el uso que se le ha dado a tus datos
                  personales.
                </li>
                <li>
                  <strong>Revocar la autorización y/o solicitar la supresión</strong> de tus datos
                  de contacto en cualquier momento, salvo cuando exista un deber legal o contractual
                  de conservar soportes contables.
                </li>
                <li>
                  <strong>Presentar quejas</strong> ante la Superintendencia de Industria y Comercio
                  (SIC) por infracciones a la normativa de protección de datos.
                </li>
              </ul>
            </section>

            <section className="terms-section">
              <h2>5. Procedimiento y plazos para ejercer tus derechos</h2>
              <p>
                Para radicar consultas o reclamos de Habeas Data (actualización, rectificación o
                supresión de tu contacto), escríbenos indicando tu nombre completo, número de
                celular y descripción de la solicitud a nuestra línea oficial de WhatsApp{' '}
                <strong className="num">{DISPLAY_PHONE}</strong>
                {LEGAL_CONTACT_EMAIL ? (
                  <>
                    {' '}
                    o al correo electrónico{' '}
                    <a href={`mailto:${LEGAL_CONTACT_EMAIL}`} className="text-link">
                      {LEGAL_CONTACT_EMAIL}
                    </a>
                  </>
                ) : null}
                .
              </p>
              <ul>
                <li>
                  <strong>Consultas:</strong> Serán atendidas en un término máximo de{' '}
                  <strong>10 días hábiles</strong> contados a partir de la fecha de recibo.
                </li>
                <li>
                  <strong>Reclamos (corrección, actualización o supresión):</strong> Serán atendidos
                  en un término máximo de <strong>15 días hábiles</strong> contados desde el día
                  siguiente a su recepción.
                </li>
              </ul>
            </section>

            <section className="terms-section">
              <h2>6. Vigencia</h2>
              <p>
                La presente política rige a partir de su publicación en este sitio web. Los datos se
                conservarán únicamente durante el tiempo razonable y necesario para cumplir con las
                finalidades logísticas, de atención al cliente y obligaciones contables vigentes en
                Colombia.
              </p>
              <p className="terms-updated-note">Última actualización: {LAST_LEGAL_UPDATE}.</p>
            </section>
          </article>

          <aside className="terms-aside">
            <div className="terms-summary-box">
              <ShieldCheck size={24} aria-hidden="true" />
              <h3>Resumen de privacidad</h3>
              <p>
                La web no guarda tus datos en servidores. La información que compartes
                voluntariamente por WhatsApp solo se usa para entregar tu domicilio en Bogotá,
                soportes contables y atención al cliente.
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Ejercer derechos por WhatsApp
              </a>
              <Link to="/terminos" className="text-link">
                Ver Términos y Condiciones →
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
