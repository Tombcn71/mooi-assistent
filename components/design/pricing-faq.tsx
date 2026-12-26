"use client";

import { euro, extraBlock, plans, trialDays } from "@/lib/pricing";
import { Link } from "./link";
import { Plus } from "lucide-react";
export function PricingFaq() {
  return (
    <section className="pricing-faq" aria-labelledby="pricing-faq-title">
      <div>
        <span className="eyebrow">CONVIENE SABERLO</span>
        <h2 id="pricing-faq-title">Preguntas sobre los planes.</h2>
        <p>
          Respuestas claras sobre los planes, los precios y la cancelación.
        </p>
        <Link to="/contacto" className="text-link">
          ¿Tienes otra pregunta?
        </Link>
      </div>
      <div className="faq-list">
        <details>
          <summary>
            ¿Cuánto cuesta Klerk?
            <Plus size={16} />
          </summary>
          <p>{plans.map((p) => `${p.name} ${euro(p.monthly)}`).join(", ").replace(/, ([^,]*)$/, " y $1")} al mes, IVA no incluido. Eliges el plan que te encaja y puedes cambiar más adelante.</p>
        </details>
        <details>
          <summary>
            ¿Los importes incluyen IVA?
            <Plus size={16} />
          </summary>
          <p>Los precios que ves no incluyen IVA. En tu factura aparecen por separado el importe del IVA y el total.</p>
        </details>
        <details>
          <summary>
            ¿Cómo funciona el pago anual?
            <Plus size={16} />
          </summary>
          <p>Con el pago anual tienes dos meses gratis. {plans.map((p) => `${p.name} cuesta ${euro(p.yearly)} al mes (${euro(p.yearTotal)} al año)`).join(", ")}, IVA no incluido.</p>
        </details>
        <details>
          <summary>
            ¿Qué cuenta como una conversación?
            <Plus size={16} />
          </summary>
          <p>{plans.map((p) => `${p.name} incluye ${p.conversations.toLocaleString("es-ES")}`).join(", ")} conversaciones al mes. Una conversación es un visitante que habla con Klerk.</p>
        </details>
        <details>
          <summary>
            ¿Qué pasa si llego a mi límite?
            <Plus size={16} />
          </summary>
          <p>Recibes un aviso antes de llegar a tu límite. Si necesitas más, compras conversaciones extra ({euro(extraBlock.price)} por cada {extraBlock.conversations}) o pasas a un plan mayor.</p>
        </details>
        <details>
          <summary>
            ¿Puedo probar primero, cambiar o cancelar?
            <Plus size={16} />
          </summary>
          <p>Sí. Puedes probar la demo sin cuenta con tu propia web, tienes {trialDays} días gratis y puedes cancelar o cambiar de plan cada mes.</p>
        </details>
      </div>
    </section>
  );
}
