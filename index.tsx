import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  COLORS,
  DUO_DISCOUNT,
  FAQ,
  HEAT_IMAGE,
  HEAT_LEVELS,
  IN_BOX,
  MODELS,
  PAGES,
  RATING,
  REVIEWS,
  SLIDES,
  USES,
  ali,
  type Slide,
} from "@/data/product";

const OG = ali("Sfa5281428cbf487da1fe80f14302f6e58");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Châle chauffant sans fil – Ourse" },
      {
        name: "description",
        content:
          "Le châle chauffant sans fil Ourse : cape zippée grand format, 3 niveaux de chaleur, se branche en USB sur votre batterie de téléphone. Lavable. Livraison offerte.",
      },
      { property: "og:title", content: "Ourse – La chaleur qui vous suit." },
      { property: "og:description", content: "Châle chauffant sans fil, 3 niveaux de chaleur, lavable. Livraison offerte." },
      { property: "og:type", content: "product" },
      { property: "og:image", content: OG },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Châle chauffant sans fil Ourse",
          brand: { "@type": "Brand", name: "Ourse" },
          image: [OG],
          offers: { "@type": "Offer", price: "43.90", priceCurrency: "EUR", availability: "https://schema.org/InStock" },
        }),
      },
    ],
  }),
  component: Store,
});

type Line = { key: string; label: string; price: number; units: number; qty: number; image: string };

const eur = (n: number) => n.toFixed(2).replace(".", ",") + " €";
const crop = (zoom?: number, origin?: string) =>
  zoom ? { transform: `scale(${zoom})`, transformOrigin: origin ?? "50% 50%" } : undefined;

function addBusinessDays(n: number) {
  const d = new Date();
  while (n > 0) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() % 6 !== 0) n--;
  }
  return d.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" });
}

function Stars({ value = 5 }: { value?: number }) {
  const full = Math.round(value);
  return (
    <span className="k-stars" aria-label={`${value} sur 5`}>
      {"★".repeat(full)}
      <span className="k-stars-off">{"★".repeat(5 - full)}</span>
    </span>
  );
}

function Logo() {
  return (
    <a href="#top" className="k-logo" aria-label="Ourse, accueil">
      <svg viewBox="0 0 32 28" aria-hidden="true">
        <circle cx="7" cy="7" r="5" fill="currentColor" />
        <circle cx="25" cy="7" r="5" fill="currentColor" />
        <ellipse cx="16" cy="17" rx="13" ry="11" fill="currentColor" />
        <ellipse cx="16" cy="21" rx="5" ry="3.5" fill="var(--k-ember)" />
      </svg>
      ourse
    </a>
  );
}

function Gallery({ variantImage }: { variantImage: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const first = useRef(true);
  const slides: Slide[] = [
    SLIDES[0]!,
    { src: variantImage, alt: "Châle chauffant Ourse, couleur choisie" },
    ...SLIDES.slice(1),
  ];

  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const n = slides.length;
    el.scrollTo({ left: ((i + n) % n) * el.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = ref.current;
    if (el) el.scrollTo({ left: el.clientWidth, behavior: "smooth" });
  }, [variantImage]);

  return (
    <div className="k-gal">
      <div
        ref={ref}
        className="k-slides"
        tabIndex={0}
        aria-label="Photos du produit"
        onScroll={(e) => setCur(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(cur - 1);
          if (e.key === "ArrowRight") go(cur + 1);
        }}
      >
        {slides.map((s, i) => (
          <figure key={s.src + i} className="k-slide">
            <img
              src={s.src}
              alt={s.alt}
              loading={i ? "lazy" : "eager"}
              style={{ objectFit: s.fit ?? "cover", objectPosition: s.position, ...crop(s.zoom, s.origin) }}
            />
            {s.title ? (
              <figcaption className="k-benefit">
                <strong>{s.title}</strong>
                {s.points ? (
                  <span>
                    {s.points.map((p) => (
                      <em key={p}>{p}</em>
                    ))}
                  </span>
                ) : null}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>
      <button className="k-nav k-prev" onClick={() => go(cur - 1)} aria-label="Photo précédente">‹</button>
      <button className="k-nav k-next" onClick={() => go(cur + 1)} aria-label="Photo suivante">›</button>
      <div className="k-count">{cur + 1} / {slides.length}</div>
      <div className="k-thumbs">
        {slides.map((s, i) => (
          <button key={s.src + i} className={i === cur ? "on" : ""} onClick={() => go(i)} aria-label={`Photo ${i + 1}`}>
            <img src={ali(s.src.split("/kf/")[1]!.replace(".jpg", ""), 220)} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

function HeatDemo() {
  const [level, setLevel] = useState(2);
  const l = HEAT_LEVELS[level - 1]!;
  return (
    <section className="k-heat">
      <div className="k-wrap k-heat-grid">
        <div className={`k-heat-img lvl-${level}`}>
          <img src={HEAT_IMAGE} alt="Le châle chauffant Ourse porté en cape" loading="lazy" />
          <span className="k-glow" aria-hidden="true" />
        </div>
        <div>
          <h2>Trois niveaux. Un seul bouton.</h2>
          <p className="k-heat-lead">Appuyez sur le bouton rond, sur la poitrine, pour passer d'un niveau à l'autre.</p>
          <div className="k-levels" role="radiogroup" aria-label="Niveau de chaleur">
            {HEAT_LEVELS.map((h) => (
              <button key={h.id} role="radio" aria-checked={h.id === level} className={h.id === level ? "on" : ""} onClick={() => setLevel(h.id)}>
                <span className="k-bars" aria-hidden="true">
                  {[1, 2, 3].map((b) => (
                    <i key={b} className={b <= h.id ? "f" : ""} />
                  ))}
                </span>
                {h.title}
              </button>
            ))}
          </div>
          <p className="k-heat-text">{l.text}</p>
        </div>
      </div>
    </section>
  );
}

function Store() {
  const [c, setC] = useState(0);
  const [m, setM] = useState(0);
  const [duo, setDuo] = useState(false);
  const [cart, setCart] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState<string | null>(null);
  const [eta, setEta] = useState<[string, string] | null>(null);
  const [sticky, setSticky] = useState(false);
  const addRef = useRef<HTMLButtonElement>(null);

  const color = COLORS[c]!;
  const model = MODELS[m]!;
  const image = color.image[model.id];
  const price = duo ? model.price * 2 - DUO_DISCOUNT : model.price;

  useEffect(() => {
    setEta([addBusinessDays(5), addBusinessDays(10)]);
    try {
      const saved = localStorage.getItem("ourse-cart");
      if (saved) setCart(JSON.parse(saved));
    } catch {
      /* stockage indisponible */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("ourse-cart", JSON.stringify(cart));
    } catch {
      /* stockage indisponible */
    }
  }, [cart]);

  useEffect(() => {
    const el = addRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e && setSticky(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setPage(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const add = () => {
    const key = `${color.id}-${model.id}-${duo ? "duo" : "solo"}`;
    const label = `${color.title} · ${model.title}${duo ? " · Duo" : ""}`;
    setCart((cs) => {
      const ex = cs.find((l) => l.key === key);
      if (ex) return cs.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
      return [...cs, { key, label, price, units: duo ? 2 : 1, qty: 1, image }];
    });
    setOpen(true);
  };
  const setQty = (key: string, d: number) =>
    setCart((cs) => cs.map((l) => (l.key === key ? { ...l, qty: l.qty + d } : l)).filter((l) => l.qty > 0));

  const count = cart.reduce((a, l) => a + l.qty * l.units, 0);
  const total = cart.reduce((a, l) => a + l.qty * l.price, 0);

  return (
    <div className="kleo ourse" id="top">
      <div className="k-ann" aria-label="Avantages">
        <div>
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i}>
              Livraison offerte <i>•</i> Se branche sur votre batterie de téléphone <i>•</i> Lavable <i>•</i> Paiement sécurisé <i>•</i>{" "}
            </span>
          ))}
        </div>
      </div>

      <header className="k-head">
        <div className="k-wrap">
          <Logo />
          <nav className="k-links">
            <a href="#chaleur">Chaleur</a>
            <a href="#avis">Avis</a>
            <a href="#faq">FAQ</a>
          </nav>
          <button className="k-cartbtn" onClick={() => setOpen(true)} aria-label="Ouvrir le panier">
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 7h12l-1 13H7L6 7z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            <b>{count}</b>
          </button>
        </div>
      </header>

      <main>
        <section className="k-buy k-knit">
          <div className="k-wrap k-buy-grid">
            <Gallery variantImage={image} />
            <div className="k-info">
              <a className="k-rate" href="#avis">
                <Stars value={4.0} /> {RATING.avg}/5 · {RATING.count} avis vérifiés
              </a>
              <h1>Châle chauffant sans fil</h1>
              <p className="k-lead">Une cape douce qui chauffe dos et épaules. Branchez-la sur votre batterie de téléphone et gardez la chaleur partout avec vous.</p>
              <div className="k-price">
                <strong>{eur(price)}</strong>
                <span>Livraison offerte</span>
              </div>

              <div className="k-lab">Couleur : {color.title}</div>
              <div className="k-sw">
                {COLORS.map((x, i) => (
                  <button key={x.id} className={i === c ? "on" : ""} onClick={() => setC(i)} aria-label={x.title} aria-pressed={i === c}>
                    <i style={{ background: x.swatch }} />
                  </button>
                ))}
              </div>

              {MODELS.length > 1 && <div className="k-lab">Modèle</div>}
              {MODELS.length > 1 && <div className="k-seg" role="radiogroup">
                {MODELS.map((x, i) => (
                  <button key={x.id} role="radio" aria-checked={i === m} className={i === m ? "on" : ""} onClick={() => setM(i)}>
                    <b>{x.title}</b>
                    <small>
                      {x.detail} · {eur(x.price)}
                    </small>
                  </button>
                ))}
              </div>}

              <div className="k-lab">Offre</div>
              <div className="k-packs" role="radiogroup">
                <button role="radio" aria-checked={!duo} className={!duo ? "on" : ""} onClick={() => setDuo(false)}>
                  <span className="k-dot" />
                  <span className="k-pack-txt">
                    <b>1 châle</b>
                    <small>Pour vous</small>
                  </span>
                  <strong>{eur(model.price)}</strong>
                </button>
                <button role="radio" aria-checked={duo} className={duo ? "on" : ""} onClick={() => setDuo(true)}>
                  <span className="k-tag">Idée cadeau</span>
                  <span className="k-dot" />
                  <span className="k-pack-txt">
                    <b>Duo · 2 châles</b>
                    <small>Un pour vous, un à offrir. Vous économisez {eur(DUO_DISCOUNT)}</small>
                  </span>
                  <strong>{eur(model.price * 2 - DUO_DISCOUNT)}</strong>
                </button>
              </div>

              <div className="k-battery">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="7" width="16" height="10" rx="2" />
                  <path d="M21 10v4M7 10v4M11 10v4" />
                </svg>
                <span>
                  <b>Batterie non incluse.</b> Utilisez celle de votre téléphone (USB 5 V) : environ 3 h au niveau fort et 5 à 6 h au niveau doux avec une batterie de 10 000 mAh. Rien à recharger sur le châle.
                </span>
              </div>

              <button ref={addRef} className="k-cta" onClick={add}>
                Ajouter au panier
              </button>
              <div className="k-pay" aria-label="Moyens de paiement">
                {["CB", "VISA", "Mastercard", "Apple Pay", "PayPal"].map((p) => (
                  <span key={p}>{p}</span>
                ))}
              </div>
              <div className="k-eta">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
                  <circle cx="7" cy="17" r="2" />
                  <circle cx="17" cy="17" r="2" />
                </svg>
                <span>
                  Commandez aujourd'hui, reçu entre le <b>{eta ? eta[0] : "…"}</b> et le <b>{eta ? eta[1] : "…"}</b>
                </span>
              </div>
              <ul className="k-reas">
                <li>
                  <b>Livraison offerte</b>suivi par e-mail
                </li>
                <li>
                  <b>14 jours</b>pour changer d'avis
                </li>
                <li>
                  <b>Garantie 2 ans</b>garantie légale
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="k-proof">
          <div className="k-wrap">
            <div>
              <strong>15 s</strong>pour chauffer
            </div>
            <div>
              <strong>3</strong>niveaux de chaleur
            </div>
            <div>
              <strong>USB</strong>sans prise murale
            </div>
          </div>
        </section>

        <div id="chaleur">
          <HeatDemo />
        </div>

        <section className="k-band k-wrap">
          <h2>Chauffez-vous, pas toute la pièce.</h2>
          <div className="k-uses k-uses-4">
            {USES.map((u) => (
              <figure key={u.label}>
                <img src={u.src} alt={u.label} loading="lazy" style={crop(u.zoom, u.origin)} />
                <figcaption>{u.label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="k-band k-wrap" style={{ paddingTop: 0 }}>
          <h2>Ourse face aux autres.</h2>
          <div className="k-tablewrap">
            <table className="k-table">
              <thead>
                <tr>
                  <th />
                  <th className="k-col">Ourse</th>
                  <th>Plaid classique</th>
                  <th>Poncho de grande marque</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Chauffe vraiment", true, false, true],
                  ["Mains libres, zip devant", true, false, true],
                  ["Lavable", true, true, true],
                  ["Batterie incluse", false, false, true],
                ].map(([label, a, b, d]) => (
                  <tr key={String(label)}>
                    <td>{label}</td>
                    {[a, b, d].map((x, i) => (
                      <td key={i} className={i === 0 ? "k-col" : ""}>
                        {x ? <span className="k-yes">✓</span> : <span className="k-no">✕</span>}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td>Prix</td>
                  <td className="k-col">
                    <b>43,90 €</b>
                  </td>
                  <td>20 à 40 €</td>
                  <td>75 à 117 €</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="k-note">Ourse se branche sur la batterie que vous avez déjà : vous ne payez pas une deuxième batterie.</p>
        </section>

        <section className="k-band k-wrap k-box" style={{ paddingTop: 0 }}>
          <img src={ali("Sc2574052255d4c3d925e8823d8eccd352")} alt="Le châle chauffant Ourse" loading="lazy" />
          <div>
            <h2>Dans le colis.</h2>
            <ul>
              {IN_BOX.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="k-note">Batterie externe non incluse.</p>
          </div>
        </section>

        <section className="k-reviews" id="avis">
          <div className="k-wrap">
            <div className="k-rhead">
              <div>
                <h2>Les avis des acheteurs</h2>
                <div className="k-big">
                  {RATING.avg}
                  <small>/5</small>
                </div>
                <Stars value={4.0} />
                <p className="k-muted">{RATING.count} avis vérifiés sur ce modèle</p>
                <p className="k-note">Avis d'acheteurs vérifiés de ce modèle, collectés sur la plateforme de notre fabricant. Seuls les avis avec un commentaire sont affichés ci-dessous.</p>
              </div>
              <div>
                {RATING.dist.map((p, i) => (
                  <div className="k-bar" key={i}>
                    <span>{5 - i} ★</span>
                    <i>
                      <u style={{ width: `${p}%` }} />
                    </i>
                    <span>{String(p).replace(".", ",")} %</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="k-revs">
              {REVIEWS.map((r, i) => (
                <article key={i} className="k-rev">
                  <header>
                    <span>
                      <b>{r.name}</b> · {r.flag}
                    </span>
                    <span>{r.date}</span>
                  </header>
                  <Stars value={r.stars} />
                  <p>{r.text}</p>
                  <span className="k-ver">✓ Achat vérifié</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="k-band k-wrap" id="faq">
          <h2>Vos questions.</h2>
          {FAQ.map(([q, a]) => (
            <details key={q} className="k-faq">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>

        <section className="k-wrap">
          <div className="k-promise">
            <h2>Une commande claire.</h2>
            <ul>
              <li>Vous payez en ligne, en toute sécurité.</li>
              <li>Vous recevez exactement le produit décrit ici : châle grand format, câble USB-C, batterie non incluse.</li>
              <li>La date de livraison estimée est affichée avant l'achat, avec un suivi par e-mail.</li>
              <li>Pas reçu ou pas conforme : vous êtes remboursé.</li>
            </ul>
          </div>
        </section>

        <section className="k-wrap k-final-wrap">
          <div className="k-final">
            <img src={ali("Sd7c5c93bdb2c4cd2822c6ba15f00b220x")} alt="Femme au chaud dans le châle chauffant Ourse" loading="lazy" />
            <div>
              <h2>La chaleur qui vous suit.</h2>
              <button className="k-cta" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                Je commande · {eur(price)}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="k-foot">
        <div className="k-wrap k-foot-grid">
          <div>
            <Logo />
            <p>Le châle chauffant qui se branche sur votre batterie de téléphone.</p>
            <p>Contact : contact@ourse-shop.fr</p>
          </div>
          <div>
            <b>Aide</b>
            {(["livraison", "retours"] as const).map((k) => (
              <button key={k} onClick={() => setPage(k)}>
                {PAGES[k]!.title}
              </button>
            ))}
          </div>
          <div>
            <b>Légal</b>
            {(["cgv", "mentions", "confid"] as const).map((k) => (
              <button key={k} onClick={() => setPage(k)}>
                {PAGES[k]!.title}
              </button>
            ))}
          </div>
        </div>
        <p className="k-wrap k-copy">© 2026 Ourse</p>
      </footer>

      <div className={`k-sticky ${sticky ? "on" : ""}`}>
        <div>
          <small>Ourse · {model.title}</small>
          <strong>{eur(price)}</strong>
        </div>
        <button className="k-cta" onClick={add}>
          Ajouter au panier
        </button>
      </div>

      <div className={`k-ov ${open ? "on" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`k-drawer ${open ? "on" : ""}`} aria-label="Panier" aria-hidden={!open}>
        <div className="k-dh">
          <h3>Votre panier</h3>
          <button onClick={() => setOpen(false)} aria-label="Fermer le panier">
            ×
          </button>
        </div>
        <div className="k-lines">
          {cart.length === 0 ? (
            <p className="k-muted">Votre panier est vide.</p>
          ) : (
            cart.map((l) => (
              <div className="k-line" key={l.key}>
                <img src={l.image} alt="" />
                <div>
                  <b>Châle chauffant Ourse</b>
                  <small>{l.label}</small>
                  <div className="k-qty">
                    <button onClick={() => setQty(l.key, -1)} aria-label="Retirer un">
                      −
                    </button>
                    <span>{l.qty}</span>
                    <button onClick={() => setQty(l.key, 1)} aria-label="Ajouter un">
                      +
                    </button>
                  </div>
                </div>
                <strong>{eur(l.qty * l.price)}</strong>
              </div>
            ))
          )}
        </div>
        <div className="k-df">
          <div className="k-tot">
            <span>Total</span>
            <span>{eur(total)}</span>
          </div>
          <p className="k-muted">Livraison offerte · Batterie non incluse</p>
          <button
            className="k-cta"
            disabled={!cart.length}
            onClick={() => {
              setOpen(false);
              setPage("checkout");
            }}
          >
            Payer en toute sécurité
          </button>
        </div>
      </aside>

      {page ? (
        <div className="k-modal" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && setPage(null)}>
          <div className="k-mbox">
            <button className="k-x" onClick={() => setPage(null)} aria-label="Fermer">
              ×
            </button>
            <h2>{PAGES[page]!.title}</h2>
            {PAGES[page]!.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
