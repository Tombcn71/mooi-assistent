"use client";

import { Link } from "@/components/design/link";
import { PublicSupport } from "@/components/design/public-support";
import { CONTACT_EMAIL } from "@/lib/site";

function PrivacyPage() {
  const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
  return (
    <PublicSupport
      title="Política de privacidad"
      intro="Claridad sobre tus datos y sobre los servicios que hacen funcionar esta web."
      legal
    >
      <article className="legal-copy">
        <section>
          <h2>1. ¿Quién es el responsable?</h2>
          <p>Klerk IA es responsable del tratamiento de los datos personales a través de esta web. Puedes contactarnos en {mail} o en la <Link to="/contacto">página de contacto</Link>.</p>
        </section>
        <section>
          <h2>2. ¿Qué datos tratamos?</h2>
          <p><strong>La dirección de tu web.</strong> Si escribes la dirección de una web, leemos la información pública de esa web para crear una demo. Guardamos esa demo para que puedas compartir un enlace a ella.</p>
          <p><strong>Conversaciones.</strong> Los mensajes que escribes o dictas en un chat los tratamos para dar una respuesta. Para ello enviamos el texto a nuestro proveedor de IA.</p>
          <p><strong>Datos de contacto.</strong> Si dejas tu nombre, correo o teléfono, o nos escribes, los usamos para ponernos en contacto contigo.</p>
        </section>
        <section>
          <h2>3. ¿Para qué los usamos?</h2>
          <p>Solo para prestar el servicio, responder preguntas y ponernos en contacto contigo. No vendemos datos ni mostramos anuncios.</p>
        </section>
        <section>
          <h2>4. Cookies y tecnología</h2>
          <p>No usamos cookies de publicidad ni de seguimiento. Esta web funciona en Vercel; allí se guardan brevemente datos técnicos como tu dirección IP para mantener la web segura y disponible.</p>
        </section>
        <section>
          <h2>5. ¿Cuánto tiempo guardamos los datos?</h2>
          <p>No más de lo necesario para el fin con el que nos los diste.</p>
        </section>
        <section>
          <h2>6. Tus derechos</h2>
          <p>Puedes pedirnos acceso a tus datos, su rectificación o su supresión. Escribe a {mail}. Si no estás de acuerdo con cómo tratamos tus datos, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD).</p>
        </section>
      </article>
    </PublicSupport>
  );
}

export const Page = PrivacyPage;
