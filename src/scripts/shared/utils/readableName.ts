const words = (text: string) => text.match(/[A-Za-z0-9]+/g) ?? [];

/**
 * Build a name from part of a URL, but keep the capitals used in the menu.
 * - "HA & Scale" and "ha-and-scale" -> "HA and scale"
 *
 * Falls back to the menu name if the two have no words in common.
 */
export function readableName(menuName: string, urlPart: string): string {
  const fromMenu = new Map(words(menuName).map((w) => [w.toLowerCase(), w]));
  const fromUrl = words(urlPart);

  if (!fromUrl.some((w) => w !== 'and' && fromMenu.has(w))) return menuName;
  return fromUrl.map((w) => fromMenu.get(w) ?? w).join(' ');
}