import { sajt } from "@/konfig/sajt";

/**
 * FÖRETAGSUPPGIFTERNA som sidan visar (sidfoten, /foretagsuppgifter och
 * /integritetspolicy). Bara för serverkomponenter: värdena läses när sidan
 * byggs.
 *
 * Adress, organisationsnummer och momsnummer är för en enskild firma ägarens
 * personliga uppgifter. De ligger därför inte i koden utan som
 * miljövariabler i Vercel (Production), och sidan byggs om när de ändras:
 *
 *   FORETAG_ADRESS   t.ex. "Gatan 1|123 45 Staden" (rader åtskilda med |)
 *   FORETAG_ORGNR
 *   FORETAG_MOMSNR
 *   FORETAG_EPOST    adressen för frågor om företaget och om personuppgifter
 *
 * Saknas en variabel gäller värdet i sajt.foretag, och saknas även det visas
 * raden inte.
 */
function varde(namn: string): string | null {
  const v = process.env[namn]?.trim();
  return v ? v : null;
}

export function foretagsuppgifter() {
  const f = sajt.foretag;
  const adress = varde("FORETAG_ADRESS");
  const epost = varde("FORETAG_EPOST") ?? f.epost ?? sajt.kontaktEpost;
  return {
    namn: f.namn,
    form: f.form,
    webbplats: f.webbplats,
    orgnr: varde("FORETAG_ORGNR") ?? f.orgnr,
    momsnr: varde("FORETAG_MOMSNR") ?? f.momsnr,
    adress: adress
      ? adress
          .split("|")
          .map((rad) => rad.trim())
          .filter(Boolean)
      : f.adress,
    /** Företagets adress om den finns, annars de som redan står vid teamet. */
    epost: epost ? [epost] : sajt.team.flatMap((m) => (m.epost ? [m.epost] : [])),
  };
}
