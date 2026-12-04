// Ourse – châle chauffant sans fil. Format "Shopify-like" (handle / variants) pour brancher Shopify plus tard.
// Photos : fournisseur AliExpress 1005013390299520 (vraies photos produit, aucune image générée par nous).
// Choisi le 02/12/2026 : + 1 000 ventes, 122 avis (4,0/5), Choice, livraison gratuite (7 à 10 j). Prix fournisseur 21,79 €.

export const ali = (id: string, size?: number) =>
  `https://ae-pic-a1.aliexpress-media.com/kf/${id}.jpg${size ? `_${size}x${size}.jpg` : ""}`;

export type Slide = {
  src: string;
  alt: string;
  title?: string;
  points?: string[];
  fit?: "cover" | "contain";
  position?: string;
  zoom?: number;
  origin?: string;
};

export type Color = { id: string; title: string; swatch: string; image: { plain: string; hood: string } };
export type Model = { id: "plain" | "hood"; title: string; detail: string; price: number; cost: number };

const one = (id: string) => ({ plain: ali(id), hood: ali(id) });
export const COLORS: Color[] = [
  { id: "beige", title: "Beige", swatch: "#D8C3A5", image: one("Sb5ac88264ecb4b47822bd8f7c372124ad") },
  { id: "sauge", title: "Vert sauge", swatch: "#8FA65A", image: one("S0a56b9f5068e4361a4d88552b768bb58I") },
  { id: "bordeaux", title: "Bordeaux", swatch: "#7A1F2B", image: one("S222fa38686f24d8cbf34abf6e43da47dR") },
];

// cost = prix fournisseur (info interne, non affichée). Prix de vente = 2 × prix fournisseur, arrondi à ,90.
export const MODELS: Model[] = [
  { id: "plain", title: "Taille unique", detail: "Se porte en cape ou se déplie en plaid", price: 43.9, cost: 21.79 },
];

export const DUO_DISCOUNT = 9.9;

export const PRODUCT = { handle: "chale-chauffant-ourse", title: "Châle chauffant sans fil", brand: "Ourse" };

export const SLIDES: Slide[] = [
  { src: ali("Sb5ac88264ecb4b47822bd8f7c372124ad"), alt: "Femme portant le châle chauffant Ourse beige", title: "Au chaud, les mains libres", points: ["3 niveaux de chaleur", "Chaud en 15 secondes"] },
  { src: ali("S1644df8842bf4ceba5d38c4141e70a28b"), alt: "Femme enveloppée dans le grand châle chauffant", title: "Grand format, sans zone froide", points: ["Couvre épaules, dos et bras"], zoom: 1.35, origin: "50% 100%" },
  { src: ali("S0a56b9f5068e4361a4d88552b768bb58I"), alt: "Femme portant le châle chauffant vert sauge", title: "Maille jacquard douce", points: ["68 % coton", "Doublure polaire"] },
  { src: ali("S88ca65c92c134aa3a49d7b2e719f58790"), alt: "Châle chauffant bordeaux zippé devant", title: "Zip devant, mains libres", points: ["Se déplie en plaid"] },
  { src: ali("S222fa38686f24d8cbf34abf6e43da47dR"), alt: "Femme portant le châle bordeaux", title: "Le cadeau qu'on garde sur les épaules" },
];

export const USES = [
  { label: "Télétravail", src: ali("Sacebce1719354a88b52a552dcc7ee1740"), zoom: 1.8, origin: "100% 100%" },
  { label: "Canapé & lecture", src: ali("Sf2901f6105834a29a319d319a2a1c1b1B"), zoom: 1.7, origin: "75% 100%" },
  { label: "Au téléphone, au chaud", src: ali("S140cbe9fabf84cdab5e126696fced8b4J"), zoom: 1.5, origin: "100% 60%" },
  { label: "Soirée télé", src: ali("S88ca65c92c134aa3a49d7b2e719f58790") },
] as { label: string; src: string; zoom?: number; origin?: string }[];

export const HEAT_IMAGE = ali("Sb5ac88264ecb4b47822bd8f7c372124ad");
export const HEAT_LEVELS = [
  { id: 1, title: "Doux", text: "Pour rester au chaud sans y penser, des heures durant." },
  { id: 2, title: "Moyen", text: "Le bon réglage pour un bureau ou un salon frais." },
  { id: 3, title: "Fort", text: "Quand on rentre gelé ou qu'on reste dehors." },
];

export const IN_BOX = ["Le châle chauffant grand format, bouton 3 niveaux intégré", "Le câble USB-C", "La poche intérieure pour la batterie"];

export const RATING = { avg: "4,0", count: "122", dist: [] as number[] };

// Avis réels d'acheteurs vérifiés (plateforme du fabricant), textes non modifiés.
export const REVIEWS = [
  { name: "Acheteur vérifié", flag: "Coloris lavande", date: "19/10/2026", stars: 5, text: "Cette couverture est très pratique. Vous pouvez le porter aussi bien au travail qu'à la maison. Il peut être utilisé comme cape ou comme couverture. Il est très confortable et très doux. L'épaisseur est parfaite et les coutures sont soignées. La vitesse de chauffage est également rapide." },
  { name: "Acheteur vérifié", flag: "Coloris ivoire", date: "19/10/2026", stars: 5, text: "Il est très agréable au toucher, l'effet chauffant est vraiment bon, le rangement est également pratique. Vous pouvez le chauffer avec une batterie en charge et il existe trois réglages de température réglables." },
  { name: "Acheteur vérifié", flag: "Coloris argent", date: "14/11/2026", stars: 5, text: "Le processus de chauffage est très rapide, l'effet de réchauffement est bon et il est très pratique à utiliser lorsqu'il est connecté à une source d'alimentation mobile. Le matériau est doux, l'apparence est plutôt agréable, et il est léger et confortable." },
  { name: "Acheteur vérifié", flag: "Coloris multi", date: "28/11/2026", stars: 5, text: "C'est très pratique à utiliser. Il suffit de brancher la batterie externe et vous pouvez commencer à l'utiliser. Il n'est pas nécessaire de charger du tout." },
];

export const FAQ = [
  ["La batterie est-elle incluse ?", "Non. Le châle se branche en USB sur n'importe quelle batterie externe (celle de votre téléphone suffit), un ordinateur ou un chargeur USB. Conseil : une batterie fine de 5 000 à 10 000 mAh se glisse mieux dans la poche."],
  ["Combien de temps ça chauffe ?", "Ça dépend de votre batterie : avec une batterie externe de 10 000 mAh, comptez environ 3 h au niveau fort et 5 à 6 h au niveau doux. Branché sur un chargeur ou un ordinateur, ça chauffe sans limite."],
  ["Faut-il le recharger ?", "Non, le châle n'a pas de batterie à recharger : il chauffe dès qu'on le branche (en 15 secondes environ). C'est votre batterie externe qui se recharge, comme d'habitude (2 à 4 h pour une 10 000 mAh classique)."],
  ["Comment changer le niveau de chaleur ?", "Avec le bouton rond sur la poitrine : appuyez pour allumer, puis pour passer d'un niveau à l'autre."],
  ["Comment le laver ?", "Débranchez et retirez le câble et la batterie, puis lavez-le en programme délicat. Laissez sécher à plat avant de le rebrancher."],
  ["Quelle taille ?", "Taille unique, grand format. Il se porte en cape zippée ou se déplie en plaid."],
  ["Quels délais de livraison ?", "Reçu en 5 à 10 jours ouvrés, avec un numéro de suivi par e-mail. La date estimée est affichée avant l'achat."],
  ["Et si ça ne me plaît pas ?", "Vous avez 14 jours après réception pour nous le retourner et être remboursé (droit de rétractation). La garantie légale de conformité de 2 ans s'applique."],
] as const;

const TODO = "[À COMPLÉTER]";
export const PAGES: Record<string, { title: string; body: string[] }> = {
  livraison: { title: "Livraison", body: ["Livraison offerte en France métropolitaine.", "Commande reçue en 5 à 10 jours ouvrés. Un e-mail avec le numéro de suivi vous est envoyé dès l'expédition.", "Si votre colis n'arrive pas dans le délai annoncé, contactez-nous : nous vous remboursons ou renvoyons le produit."] },
  retours: { title: "Retours et remboursements", body: ["Droit de rétractation : 14 jours à compter de la réception, sans justification (art. L221-18 du Code de la consommation).", "Comment faire : écrivez à contact@ourse-shop.fr avec votre numéro de commande. Remboursement sous 14 jours après réception du retour, avec le même moyen de paiement.", "Produit abîmé ou ne chauffant pas : envoyez-nous une photo ou une vidéo, nous le remplaçons ou le remboursons.", "Garantie légale de conformité (2 ans) et garantie des vices cachés."] },
  cgv: { title: "Conditions générales de vente", body: [`Vendeur : ${TODO} raison sociale, SIRET, adresse.`, `Prix en euros TTC ${TODO} (ou « TVA non applicable, art. 293 B du CGI » en micro-entreprise). Livraison offerte.`, "La commande est ferme après paiement intégral en ligne. Le produit, ses caractéristiques (batterie non incluse) et la date de livraison estimée sont indiqués avant l'achat.", "Livraison : voir la page Livraison. Délai maximum : 10 jours ouvrés.", "Rétractation et garanties : voir la page Retours. Garantie légale de conformité (art. L217-3 et suivants du Code de la consommation) et garantie des vices cachés (art. 1641 du Code civil).", `Médiateur de la consommation : ${TODO}.`] },
  mentions: { title: "Mentions légales", body: [`Éditeur : ${TODO} nom, statut, SIRET, adresse, e-mail, téléphone.`, `Directeur de la publication : ${TODO}.`, `Hébergeur : ${TODO} (ex. Shopify Inc.).`] },
  confid: { title: "Confidentialité", body: ["Nous collectons uniquement les données nécessaires à votre commande (nom, adresse, e-mail, téléphone) pour la traiter et la livrer. Elles ne sont jamais revendues.", "Vous pouvez demander l'accès, la rectification ou la suppression de vos données à contact@ourse-shop.fr.", `Responsable du traitement : ${TODO}.`] },
  checkout: { title: "Paiement bientôt disponible", body: ["La boutique est en préparation : le paiement sécurisé sera activé très prochainement."] },
};
