import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { DISPLAY_PHONE, SOCIAL_HANDLE, WHATSAPP_NUMBER } from '../data/catalog';

export const TermsPage: React.FC = () => {
  return (
    <div className="inner-page">
      <section className="page-hero-band">
        <div className="container page-hero-inner">
          <div>
            <h1>Términos y Condiciones</h1>
            <p className="section-script">Transparencia en cada pedido</p>
            <p className="page-hero-lead">
              Condiciones de compra, entregas a domicilio en Bogotá y política de tratamiento de
              datos personales de La Galletería ({SOCIAL_HANDLE}).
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
              <h2>1. Modalidad de servicio y cobertura</h2>
              <p>
                <strong>La Galletería</strong> opera con pedidos exclusivamente a domicilio en
                Bogotá, Colombia y zonas aledañas sujetas a cobertura. No contamos con punto físico
                de atención presencial; cada producto se hornea y prepara sobre pedido para
                entregarlo fresco en la dirección indicada por el cliente.
              </p>
            </section>

            <section className="terms-section">
              <h2>2. Formalización de pedidos por WhatsApp</h2>
              <p>
                Este sitio web facilita la selección de sabores, combos y cotizaciones para enviar
                un resumen ordenado a nuestra línea oficial de WhatsApp (
                <strong className="num">{DISPLAY_PHONE}</strong>). Ningún pedido ni cotización se
                considera confirmado hasta recibir respuesta expresa de nuestro equipo validando
                disponibilidad, valor del domicilio y ventana de entrega.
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
                suministrar una dirección exacta, referencias de entrega y un número de celular
                activo para coordinar la recepción.
              </p>
            </section>

            <section className="terms-section">
              <h2>5. Productos perecederos, alérgenos y novedades</h2>
              <p>
                Nuestros productos son alimentos artesanales y perecederos elaborados con harina de
                trigo (gluten), lácteos, mantequilla y huevo, y se preparan en un espacio donde se
                manipulan frutos secos como <strong>maní, pistacho, avellanas y almendras</strong>.
              </p>
              <p>
                Por tratarse de productos alimenticios perecederos preparados bajo pedido, no
                aplican cambios ni devoluciones una vez entregados en buen estado. En caso de
                presentarse alguna novedad con la orden recibida, debe reportarse inmediatamente al
                momento de la entrega a través de nuestro WhatsApp oficial.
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

            <section className="terms-section" id="datos">
              <h2>7. Tratamiento de datos personales (Ley 1581 de 2012)</h2>
              <p>
                En cumplimiento de la Ley 1581 de 2012 de protección de datos personales en
                Colombia, informamos que:
              </p>
              <ul>
                <li>
                  <strong>Sin almacenamiento en servidor:</strong> Este sitio web no guarda tus
                  datos personales en bases de datos propias ni los comparte con terceros con fines
                  comerciales. Los productos añadidos a tu bolsa se conservan únicamente en el
                  almacenamiento local de tu navegador para tu comodidad.
                </li>
                <li>
                  <strong>Finalidad de los datos solicitados:</strong> Los datos que ingresas
                  voluntariamente (<em>nombre, dirección, localidad, barrio, número de celular y
                  detalle de tu pedido o evento</em>) se emplean únicamente para generar el mensaje
                  de WhatsApp que envías directamente a La Galletería con el fin de confirmar,
                  facturar y entregar tu pedido a domicilio.
                </li>
                <li>
                  <strong>Derechos del titular:</strong> Puedes conocer, actualizar, rectificar o
                  solicitar la supresión de tu información de contacto en cualquier momento
                  escribiendo a nuestra línea oficial de WhatsApp (
                  <span className="num">{DISPLAY_PHONE}</span>).
                </li>
              </ul>
            </section>
          </article>

          <aside className="terms-aside">
            <div className="terms-summary-box">
              <ShieldCheck size={24} aria-hidden="true" />
              <h3>Resumen rápido de tus datos</h3>
              <p>
                Solo pedimos los 4 datos necesarios para entregar tu domicilio en Bogotá: nombre,
                dirección/localidad, sabores y celular. Todo se envía directamente por ti vía
                WhatsApp.
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Consultar por WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
