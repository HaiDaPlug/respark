import { ankare, texter } from "@/innehall/texter";
import { sajt } from "@/konfig/sajt";

/**
 * Vart "Kom igång"-knapparna i menyn, heron och avslutningen leder:
 * registreringen när den finns, annars prisdelen.
 */
export function komIgangHref() {
  return sajt.lankar.komIgang ?? `/#${ankare.pris}`;
}

/** Texten på "Kom igång"-knapparna: "Testa gratis i N dagar" när det finns en provperiod. */
export function komIgangEtikett() {
  const dagar = sajt.pris.provperiodDagar;
  return dagar ? texter.pris.ctaProvperiod(dagar) : texter.meny.cta;
}

/**
 * Numret som "Ring oss" använder: sajt.kontaktTelefon, annars det första
 * numret i teamet. null = ingen ring-knapp visas.
 */
export function kontaktTelefon() {
  return sajt.kontaktTelefon ?? sajt.team.find((m) => m.telefon)?.telefon ?? null;
}

/**
 * Ett svenskt nummer som det skrivs ("070-123 45 67") som ring-länk
 * ("tel:+46701234567"). Fungerar även om numret redan börjar med +46.
 */
export function telefonHref(nummer: string) {
  const siffror = nummer.replace(/[^\d+]/g, "");
  const internationellt = siffror.startsWith("+") ? siffror : siffror.replace(/^0/, "+46");
  return `tel:${internationellt}`;
}

/**
 * Om sektionen "Vi som står bakom" visas: när någon i teamet har bild,
 * telefon eller mejl, eller när platshållare är på. Annars döljs den, och
 * länkarna dit ("Kontakt") döljs också.
 */
/**
 * Adresserna för frågor om företaget och om personuppgifter: företagets egen
 * om den finns (sajt.foretag.epost), annars de som redan står vid teamet.
 */
export function foretagetsEpost(): string[] {
  if (sajt.foretag.epost) return [sajt.foretag.epost];
  if (sajt.kontaktEpost) return [sajt.kontaktEpost];
  return sajt.team.flatMap((m) => (m.epost ? [m.epost] : []));
}

/** Dit en intresseanmälan går: kontaktadressen om den finns, annars teamets adresser. */
export function intresseAdresser(): string[] {
  if (sajt.kontaktEpost) return [sajt.kontaktEpost];
  return sajt.team.flatMap((m) => (m.epost ? [m.epost] : []));
}

/**
 * "Anmäl intresse": ett mejl med ämne och förifyllda rader (bokningssystem,
 * verksamhet, namn, telefon). Ett mejl och inget formulär, så att webbplatsen
 * inte tar emot eller sparar några uppgifter själv. null om ingen adress finns.
 */
export function intresseHref(): string | null {
  const till = intresseAdresser();
  if (till.length === 0) return null;
  const t = texter.komIgang.annat;
  return `mailto:${till.join(",")}?subject=${encodeURIComponent(t.amne)}&body=${encodeURIComponent(t.brev)}`;
}

export function visaKontakt() {
  const harUppgifter = sajt.team.some((m) => m.bild || m.telefon || m.epost) || Boolean(sajt.kontaktEpost);
  return harUppgifter || sajt.visaPlatshallare;
}
