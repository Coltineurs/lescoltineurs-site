// Données structurées schema.org « Restaurant » (affichées sur la page d'accueil).
import site from "./site.js";
import presse from "./presse.js";

const ouvert = site.horaires.filter((h) => h.services.length);
// Regroupe les jours qui ont les mêmes horaires pour un JSON-LD compact.
const specs = [];
for (const [i] of ouvert[0].services.entries()) {
  const [opens, closes] = ouvert[0].services[i];
  specs.push({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ouvert.filter((h) => h.services[i]?.[0] === opens && h.services[i]?.[1] === closes).map((h) => `https://schema.org/${h.code}`),
    opens,
    closes,
  });
}

export default {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${site.url}/#restaurant`,
  name: site.nom,
  description: site.description,
  url: `${site.url}/`,
  telephone: site.telephoneIntl,
  image: [`${site.url}/img/salle-interieur-1080.jpeg`, `${site.url}/img/plat-ris-de-veau-morilles-1080.jpeg`],
  logo: `${site.url}/img/logo-600.jpeg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.adresse.rue,
    postalCode: site.adresse.codePostal,
    addressLocality: site.adresse.ville,
    addressCountry: site.adresse.pays,
  },
  alternateName: "Restaurant Les Coltineurs",
  servesCuisine: ["Française", "Bistrot", "Cuisine de saison", "Terre-mer"],
  keywords: "bistrot, restaurant Paris 16, ris de veau, homard, couteaux, vins de vignerons, privatisation, Maison de la Radio, Auteuil",
  areaServed: "Paris 16e",
  founder: [
    { "@type": "Person", name: "Gabin Jarry", jobTitle: "Chef de cuisine" },
    { "@type": "Person", name: "Nicolas Estivin", jobTitle: "Responsable de salle" },
  ],
  priceRange: "€€€",
  acceptsReservations: site.zenchef.reserver,
  hasMenu: `${site.url}/menu/`,
  openingHoursSpecification: specs,
  hasMap: site.carte,
  contactPoint: [
    { "@type": "ContactPoint", contactType: "reservations", telephone: site.telephoneIntl, url: site.zenchef.reserver },
    { "@type": "ContactPoint", contactType: "groupes et privatisations", url: site.whatsapp, email: site.emailPrivatisation, availableLanguage: ["French", "English"] },
  ],
  sameAs: [
    site.instagram,
    site.whatsapp,
    "https://www.facebook.com/Les-Coltineurs-323930461653147/",
    "https://www.thefork.fr/restaurant/les-coltineurs-r847253",
    "https://www.tripadvisor.fr/Restaurant_Review-g187147-d19432343-Reviews-Les_Coltineurs-Paris_Ile_de_France.html",
    "https://www.pagesjaunes.fr/pros/59445833",
    "https://www.petitfute.com/v17231-17291-paris-75016/c1165-restaurants/c4-cuisine-francaise/c1-bistrot-brasserie/1938819-les-coltineurs.html",
    "https://www.privateaser.com/lieu/41520-les-coltineurs",
  ],
  // Articles de presse qui parlent du restaurant (même liste que la page /presse/).
  subjectOf: presse.map((a) => ({
    "@type": "Article",
    headline: a.titre,
    url: a.url,
    ...(a.date ? { datePublished: a.date } : {}),
    publisher: { "@type": "Organization", name: a.media },
    ...(a.auteur ? { author: { "@type": "Person", name: a.auteur } } : {}),
  })),
};
