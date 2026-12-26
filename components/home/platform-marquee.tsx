import { siGoogletagmanager, siJoomla, siShopify, siSquarespace, siWebflow, siWix, siWordpress, siDrupal } from "simple-icons";

const platforms = [
  { name: "WordPress", icon: siWordpress },
  { name: "Wix", icon: siWix },
  { name: "Squarespace", icon: siSquarespace },
  { name: "Shopify", icon: siShopify },
  { name: "Webflow", icon: siWebflow },
  { name: "Joomla", icon: siJoomla },
  { name: "Drupal", icon: siDrupal },
  { name: "Google Tag Manager", icon: siGoogletagmanager },
];

/** A slow, endless row of the website platforms Klerk works on. The row is shown twice so the loop has no gap. */
export function PlatformMarquee() {
  return (
    <div className="platform-marquee" aria-label={platforms.map((p) => p.name).join(", ")}>
      <ul className="platform-track" aria-hidden="true">
        {[...platforms, ...platforms].map((p, i) => (
          <li key={i}>
            <svg viewBox="0 0 24 24" role="img" focusable="false">
              <path d={p.icon.path} />
            </svg>
            <span>{p.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
