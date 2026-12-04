# leitweg-id

Leitweg-ID prüfen und Prüfziffer berechnen, für XRechnungen an Behörden in Deutschland. Ohne Abhängigkeiten, Node.js und Browser, mit TypeScript-Typen.

**Ohne Code prüfen:** [Leitweg-ID online prüfen](https://xrechnung-pro.de/leitweg-id-pruefen) (kostenlos, ohne Anmeldung)

## Was geprüft wird

Eine Leitweg-ID hat die Form `Grobadressierung-Feinadressierung-Prüfziffer`, die Feinadressierung ist optional:

| Teil | Regel |
|---|---|
| Grobadressierung | 2 bis 12 Ziffern |
| Feinadressierung | bis zu 30 Buchstaben oder Ziffern (optional) |
| Prüfziffer | 2 Ziffern nach ISO 7064 Mod 97-10, berechnet über Grob- und Feinadressierung |

Die Prüfziffer wird wie bei der IBAN gebildet: Buchstaben werden zu Zahlen (A = 10 … Z = 35), `00` angehängt, `98 - (Zahl mod 97)`.

## Installation

```sh
npm install github:xrechnung-pro/leitweg-id
```

Oder `index.js` direkt kopieren, es sind rund 40 Zeilen.

## Verwendung

```js
import { parseLeitwegId, isValidLeitwegId, checkDigits } from 'leitweg-id';

isValidLeitwegId('991-33333TEST-33');      // true
parseLeitwegId('991-33333TEST-34');
// { valid: false, code: 'CHECKSUM', expected: '33',
//   parts: { grob: '991', fein: '33333TEST', pruefziffer: '34' },
//   reason: 'Die Pruefziffer passt nicht. Erwartet waere 33.' }
checkDigits('04011000', '1234512345');     // '06'
```

`code` ist einer von `PARTS`, `GROB`, `FEIN`, `FORMAT`, `CHECKSUM`; `reason` ist ein deutscher Satz, den du Nutzern direkt anzeigen kannst.

## Grenzen

Die Prüfung sagt, ob eine Leitweg-ID formal richtig aufgebaut ist. Ob es die ID wirklich gibt und ob sie zur Behörde passt, kann nur die Behörde selbst bestätigen.

## Weiterführend

- [Leitweg-ID erklärt](https://xrechnung-pro.de/ratgeber/leitweg-id): Aufbau, wo man sie findet, typische Fehler
- [Fehlercodes der XRechnung-Prüfung](https://xrechnung-pro.de/fehler) auf Deutsch erklärt, auch als [offener Datensatz](https://github.com/xrechnung-pro/xrechnung-fehlercodes)
- [XRechnung an eine Behörde erstellen](https://xrechnung-pro.de/erstellen), im Browser, vom KoSIT-Validator geprüft

## English

Validate German *Leitweg-ID* (routing ID required in XRechnung invoices to public authorities, BT-10) and compute its check digits (ISO 7064 Mod 97-10). Zero dependencies, ESM, TypeScript types included. MIT licensed.

---

MIT License. Gepflegt von [XRechnung Pro](https://xrechnung-pro.de).
