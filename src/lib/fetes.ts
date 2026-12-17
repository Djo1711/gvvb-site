/**
 * Habillage de Noël et des fêtes.
 *
 * Passer MODE_FETES à false (début janvier) pour retirer d'un coup le logo de Noël,
 * la guirlande et le bandeau, et revenir au logo habituel.
 * Le favicon (src/app/icon.png) est un fichier à part : le remettre via git si besoin.
 */
export const MODE_FETES = true;

/** Logo rouge, pour les fonds clairs (menu). */
export const LOGO = MODE_FETES ? "/logo-gvvb-noel.png" : "/logo-gvvb.png";

/** Logo blanc, pour les fonds sombres (accueil, en-têtes, pied de page). */
export const LOGO_BLANC = MODE_FETES ? "/logo-gvvb-noel-blanc.png" : "/logo-gvvb-blanc.png";
