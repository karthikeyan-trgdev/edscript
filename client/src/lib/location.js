import content from '@shared/content.json';

// One source for every map / directions link on the site (footer, contact cards, map).
// footer.contact.mapEmbed: the exact Google Maps "Embed a map" URL for the contact-page map.
// footer.contact.mapLink: the exact Google Maps place link for "Open in Google Maps".
// footer.contact.mapCoords ("lat,lng"): the exact pin used by the directions / open-in-maps links.
// Fallbacks: mapQuery (an area Google resolves correctly), then the address itself.
const info = content.footer.contact;
const target = (info.mapCoords || info.mapQuery || info.location).trim();
const q = encodeURIComponent(target);

export const ADDRESS = info.location;
export const MAP_EMBED = info.mapEmbed || `https://maps.google.com/maps?q=${q}&z=${info.mapCoords ? 18 : 16}&output=embed`;
export const MAP_OPEN = info.mapLink || `https://www.google.com/maps/search/?api=1&query=${q}`;
// opens turn-by-turn directions (Google Maps app on phones)
export const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
