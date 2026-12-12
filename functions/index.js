// Startseite "/": Sprache nach dem Browser wählen (Standard aller zweisprachigen Projekte).
// Englisch bleibt auf "/", Browser mit Deutsch vor Englisch kommen nach "/de". Nur beim Aufruf von außen,
// nie bei Klicks innerhalb der Seite, nie für Suchmaschinen; kein Cookie. Siehe rand/sprachwahl.mjs.
import { eingang } from '../rand/sprachwahl.mjs';

export const PFADE = { en: '/', de: '/de' };

export function onRequest(context) {
  return eingang(context.request, () => context.next(), PFADE);
}
