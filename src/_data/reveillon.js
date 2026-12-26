// Offre du réveillon du 31 décembre 2026 : page /reveillon/ (et /en/new-years-eve/) + bandeau sur l'accueil.
// Tout disparaît automatiquement après le 1er janvier 2027 inclus :
// - au build : la page n'est plus générée et le bandeau n'est plus affiché ;
// - dans le navigateur : un petit script masque le bandeau et renvoie la page vers l'accueil dès le 2 janvier 0h (heure de Paris).
const fin = "2027-01-02T00:00:00+01:00";
export default {
  fin,
  actif: Date.now() < new Date(fin).getTime(),
};
