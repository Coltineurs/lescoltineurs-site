// Questions fréquentes de la page d'accueil (affichées ET envoyées à Google en données structurées FAQPage).
import site from "./site.js";

export default [
  {
    question: "Où se trouve le restaurant Les Coltineurs ?",
    reponse: `Au ${site.adresse.rue}, ${site.adresse.codePostal} ${site.adresse.ville}, dans le 16e arrondissement, quartier d'Auteuil. Métro Mirabeau ou Église d'Auteuil (ligne 10).`,
  },
  {
    question: "Quels sont les horaires d'ouverture ?",
    reponse: "Du mardi au samedi, de 12h à 14h30 et de 18h30 à 23h. Le restaurant est fermé au public le dimanche et le lundi.",
  },
  {
    question: "Comment réserver une table ?",
    reponse: `En ligne via notre module de réservation, ou par téléphone au ${site.telephone}. Nous vous conseillons de réserver, surtout le soir et en fin de semaine.`,
  },
  {
    question: "Quel type de cuisine servez-vous ?",
    reponse: "Une cuisine de bistrot français, de saison et généreuse, signée Gabin Jarry, à partir de produits finement sourcés. La carte évolue régulièrement selon les arrivages.",
  },
  {
    question: "Quelles sont les spécialités des Coltineurs ?",
    reponse: "Le cœur de ris de veau, servi aux morilles ou en surf & turf avec un homard du Maine, le homard rôti au beurre d'estragon, les couteaux en persillade et chorizo et la côte de bœuf « Galice » maturée 30 jours, à partager. Toute la carte est sur la page Menu du site.",
  },
  {
    question: "Le restaurant est-il près de la Maison de la Radio ?",
    reponse: "Oui. Les Coltineurs sont avenue de Versailles, à quelques minutes à pied de la Maison de la Radio et de la Seine, entre Auteuil et Javel. Métro Mirabeau ou Église d'Auteuil (ligne 10).",
  },
  {
    question: "Accueillez-vous les groupes ?",
    reponse: `Oui, avec une formule adaptée, du mardi au samedi. Pour un groupe, écrivez-nous à ${site.emailContact} ou appelez le ${site.telephone}.`,
  },
  {
    question: "Le personnel parle-t-il anglais ?",
    reponse: "Oui. La carte est en français, et l'équipe la traduit et l'explique volontiers en anglais. Le site existe aussi en anglais.",
  },
  {
    question: "Quels vins proposez-vous ?",
    reponse: "Uniquement des vins de petits vignerons attachés à une agriculture et une vinification saines : champagnes, Loire, Bourgogne, Beaujolais, Rhône, Languedoc. Nicolas vous conseille volontiers en salle.",
  },
  {
    question: "Peut-on privatiser le restaurant ?",
    reponse: `Oui, tous les jours de la semaine, midi ou soir, à partir de 1 500 €, pour un anniversaire, un repas d'entreprise ou une fête de famille. Écrivez à Nicolas : ${site.emailPrivatisation}.`,
  },
];
