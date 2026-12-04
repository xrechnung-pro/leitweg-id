// Leitweg-ID pruefen und Pruefziffer berechnen (ISO 7064 Mod 97-10, wie in der KoSIT-Spezifikation)
// MIT License, https://github.com/xrechnung-pro/leitweg-id
// Online ohne Code: https://xrechnung-pro.de/leitweg-id-pruefen

function mod97(numeric) {
  let r = 0;
  for (const ch of numeric) r = (r * 10 + Number(ch)) % 97;
  return r;
}
const lettersToDigits = (s) => s.toUpperCase().replace(/[A-Z]/g, (c) => String(c.charCodeAt(0) - 55));

/** Pruefziffer fuer Grob- und (optional) Feinadressierung, z. B. checkDigits('991', '33333TEST') === '33' */
export function checkDigits(grob, fein = '') {
  return String(98 - mod97(lettersToDigits(String(grob) + String(fein).toUpperCase()) + '00')).padStart(2, '0');
}

/**
 * Leitweg-ID pruefen. Gibt { valid, parts, expected?, reason?, code? } zurueck.
 * reason ist ein deutscher Satz fuer Endnutzer, code ein stabiler Schluessel fuer Programme.
 */
export function parseLeitwegId(raw) {
  const id = String(raw ?? '').trim().toUpperCase();
  const p = id.split('-');
  if (p.length < 2 || p.length > 3) return { valid: false, code: 'PARTS', reason: 'Eine Leitweg-ID hat zwei oder drei Teile, getrennt durch Bindestriche, z. B. 991-12345-67.' };
  const grob = p[0], fein = p.length === 3 ? p[1] : '', pz = p[p.length - 1];
  const parts = { grob, fein: fein || null, pruefziffer: pz };
  if (!/^\d{2,12}$/.test(grob)) return { valid: false, parts, code: 'GROB', reason: 'Der erste Teil (Grobadressierung) besteht aus 2 bis 12 Ziffern.' };
  if (fein && !/^[A-Z0-9]{1,30}$/.test(fein)) return { valid: false, parts, code: 'FEIN', reason: 'Der mittlere Teil (Feinadressierung) darf nur Buchstaben und Ziffern enthalten, hoechstens 30.' };
  if (!/^\d{2}$/.test(pz)) return { valid: false, parts, code: 'FORMAT', reason: 'Die Pruefziffer am Ende besteht aus genau 2 Ziffern.' };
  const expected = checkDigits(grob, fein);
  if (expected !== pz) return { valid: false, parts, expected, code: 'CHECKSUM', reason: `Die Pruefziffer passt nicht. Erwartet waere ${expected}.` };
  return { valid: true, parts };
}

export const isValidLeitwegId = (raw) => parseLeitwegId(raw).valid;
