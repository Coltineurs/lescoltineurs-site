// Temporary New Year's Eve page: online until 1 January 2027 included.
export default {
  eleventyComputed: {
    permalink: (d) => (d.reveillon.actif ? "/en/new-years-eve/" : false),
    eleventyExcludeFromCollections: (d) => !d.reveillon.actif,
  },
};
