"use client";

import { Link } from "@/components/design/link";
import { PublicSupport } from "@/components/design/public-support";
import { CONTACT_EMAIL } from "@/lib/site";

function TermsPage() {
  return (
    <PublicSupport
      title="Condiciones generales"
      intro="Un punto de partida claro para el uso de Klerk."
      legal
    >
      <article className="legal-copy">
        <section>
          <h2>1. Prestador</h2>
          <p>Klerk IA es un asistente web digital e inteligente para clientes profesionales. Puedes contactarnos en <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
        </section>
        <section>
          <h2>2. El servicio</h2>
          <p>Klerk responde a las preguntas de los visitantes de tu web, ayuda con las citas y recoge solicitudes, con la información que tú pones a su disposición.</p>
        </section>
        <section>
          <h2>3. Uso</h2>
          <p>Te aseguras de que la información que das a Klerk es correcta y de que tienes derecho a usarla. No usas Klerk para fines ilícitos.</p>
        </section>
        <section>
          <h2>4. Precios y pago</h2>
          <p>Los precios están en la <Link to="/precios">página de precios</Link>, IVA no incluido. Pagas al mes o al año.</p>
        </section>
        <section>
          <h2>5. Periodo de prueba y cancelación</h2>
          <p>Puedes probar Klerk 14 días gratis. Después puedes cancelar cada mes.</p>
        </section>
        <section>
          <h2>6. Privacidad</h2>
          <p>Cómo tratamos los datos lo puedes leer en la <Link to="/privacidad">política de privacidad</Link>.</p>
        </section>
        <section>
          <h2>7. Tu contenido</h2>
          <p>Conservas los derechos sobre tu propio contenido. Klerk solo lo usa para prestarte el servicio.</p>
        </section>
        <section>
          <h2>8. Responsabilidad</h2>
          <p>Klerk responde a partir de tu información. El asesoramiento fiscal o financiero personal sigue en manos de tu equipo.</p>
        </section>
      </article>
    </PublicSupport>
  );
}

export const Page = TermsPage;
