// Page temporaire du réveillon : en ligne jusqu'au 1er janvier 2027 inclus.
// Après cette date, la page n'est plus générée au build suivant (et un script la renvoie vers l'accueil).
export default {
  eleventyComputed: {
    permalink: (d) => (d.reveillon.actif ? "/reveillon/" : false),
    eleventyExcludeFromCollections: (d) => !d.reveillon.actif,
  },
};
