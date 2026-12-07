/**
 * ALL TEXT PÅ SIDAN – på ett ställe.
 *
 * Komponenterna hämtar sina texter härifrån, så copy kan ändras utan att
 * röra layouten. Produktnamnet kommer från src/konfig/sajt.ts.
 *
 * Skrivregler för sidan:
 * - ELI5 (2026-10-23): skriv så att en femåring förstår. Vardagsord, korta
 *   meningar, en sak i taget och konkreta exempel. Inga facktermer
 *   (utskick, import, kolumner, återbesök, uppföljning) och inget bildspråk
 *   (faller mellan stolarna, egen röst). Hellre "SMS" än "påminnelse" när
 *   det är tydligare.
 * - Sälj resultatet (kunder som kommer tillbaka), inte tekniken.
 * - Lova aldrig bokningar, avkastning eller integrationer som inte finns.
 * - Skriv "bokningar efter SMS:et", aldrig att ett SMS orsakade en bokning.
 * - "SMS" med gemener, som Språkrådet rekommenderar.
 */
import { sajt } from "@/konfig/sajt";
import { antalMedBokstaver, kronor, rabatteratPris } from "@/lib/pris";

const p = sajt.produktnamn;

/**
 * Svaret på "Fungerar det med mitt bokningssystem?". Här står erbjudandets
 * hela villkor (sajt.pris.intresseerbjudande), så att kortet längst ner på
 * sidan kan vara kort: vad rabatten räknas på, från när, och vad priset blir.
 */
const svarAnnatSystem = (() => {
  const grund = `I dag fungerar ${p} med Bokadirekt. Har du ett annat bokningssystem? Anmäl intresse längst ner på sidan, så hör vi av oss när vi har stöd för det.`;
  const e = sajt.pris.visning === "bekraftad" ? sajt.pris.intresseerbjudande : null;
  if (!e) return grund;
  const { ordinarie, period, momstext } = sajt.pris;
  return `${grund} Då får du ${e.rabattProcent} % rabatt på det ordinarie priset under dina första ${antalMedBokstaver(e.manader)} månader, räknat från att ditt abonnemang startar: ${kronor(rabatteratPris(ordinarie, e.rabattProcent))} per ${period} i stället för ${kronor(ordinarie)}, ${momstext}.`;
})();

/** Ankarlänkar till sektionerna. Används av menyn, knappar och sidfoten. */
export const ankare = {
  /** Sektionen efter heron, där berättelsen fortsätter. */
  varfor: "varfor",
  saFungerarDet: "sa-fungerar-det",
  pris: "pris",
  /** Sektionen "Vi som står bakom", med telefon och mejl. */
  kontakt: "kontakt",
  fragor: "vanliga-fragor",
  komIgang: "kom-igang",
} as const;

export const texter = {
  meta: {
    /** Undertext i delningsbilden. */
    undertitel: "Fler återbesök för behandlare och salonger",
    titel: `${p} – Få tillbaka kunder som inte bokat på länge`,
    beskrivning:
      "Automatiska SMS-påminnelser för behandlare, kliniker och salonger. Kunder som inte bokat på länge får en personlig påminnelse, och du ser vilka som bokar efter utskicket. Fungerar med Bokadirekt.",
  },

  meny: {
    lankar: [
      { etikett: "Så fungerar det", href: `/#${ankare.saFungerarDet}` },
      /** Egen sida: varför Respark (test 2026-11-16, gren jamforelse; hette "Jämförelse" till 2026-11-17). */
      { etikett: "Varför oss", href: "/varfor-oss" },
      { etikett: "Pris", href: `/#${ankare.pris}` },
      { etikett: "Vanliga frågor", href: `/#${ankare.fragor}` },
      { etikett: "Kontakt", href: `/#${ankare.kontakt}` },
    ],
    cta: "Kom igång",
    loggaIn: "Logga in",
    oppna: "Öppna menyn",
    stang: "Stäng menyn",
  },

  /**
   * Heron är början på en berättelse: bara rubriken, ingen beskrivning. Den
   * fortsätter i nästa sektion (problem.rubrik), som besökaren ska vilja
   * scrolla till. Rubriken delas upp så att "inte glömt" kan få sin
   * understrykning.
   */
  hero: {
    rubrik: { fore: "Dina kunder har", markerad: "inte glömt", efter: "dig." },
    /**
     * En rad under rubriken som säger vad tjänsten är, så att besökaren
     * förstår det inom de första sekunderna. Berättelsen lever kvar i rubriken.
     */
    kategori: "Respark skickar ett SMS till kunder som inte har varit hos dig på ett tag.",
    /** Namnet på pilen nedåt i heron, för skärmläsare (pilen har ingen synlig text). */
    lasVidare: "Läs vidare",
    /** Knappen i heron öppnar bokningen av uppstartsmötet, och raden under säger vad som händer. */
    cta: "Kom igång",
    ctaNot: (minuter: number) => `Kostnadsfritt uppstartsmöte på ${minuter} minuter. Ingen bindningstid.`,
    /** Den tysta länken bredvid knappen, ner till "Så fungerar det". */
    seHur: "Se hur det fungerar",
    partner: (forbund: string) => `Särskilt erbjudande för medlemmar i ${forbund}`,
    partnerLank: "Se medlemspriset",
  },

  /** Exempeldata i illustrationerna. Påhittade personer – inga riktiga kunder. */
  exempel: {
    etikett: "Exempelvy",
    avsandare: "Din verksamhet",
    bokningslank: "boka.dinverksamhet.se",
    sms: "Hej Anna! Det var ett tag sedan vi sågs. Välkommen att boka en ny tid hos oss.",
    status: { inaktiv: "Inte bokat på ett tag", skickat: "SMS skickat", bokat: "Bokat igen" },
    /** Låsskärmen i heron. */
    lasskarm: { klocka: "9:41", datum: "tisdag 10 juni", app: "Meddelanden", nar: "nu" },
    /** Kundkortet som svävar bredvid telefonen i heron. Det byter status när SMS:et kommer. */
    kund: { namn: "Anna Lindqvist", initialer: "AL" },
    /**
     * Kunderna i produktbilderna i "Så fungerar det" (illustrationer/StegVyer.tsx):
     * när de var hos dig senast och när de bokade igen efter SMS:et.
     */
    kunder: [
      { initialer: "AL", namn: "Anna Lindqvist", senast: "december", bokade: "14 mars" },
      { initialer: "JB", namn: "Johan Berg", senast: "november", bokade: "17 mars" },
      { initialer: "SK", namn: "Sara Karlsson", senast: "oktober", bokade: "21 mars" },
    ],
    heroBeskrivning:
      "Exempel: en påminnelse från verksamheten plingar in på Annas telefon: Hej Anna! Det var ett tag sedan vi sågs. Välkommen att boka en ny tid hos oss. Efter SMS:et står det Bokat igen vid Anna.",
  },

  /**
   * Efter heron: varför kunder inte kommer tillbaka, som en tidslinje
   * (sektioner/Problem.tsx). Bygger på kundcaset från Osteopaticentrum.
   * "ikon" väljer symbol i komponenten, "bokning" hur "Boka ny tid" ser ut.
   */
  problem: {
    /** Fortsättningen på heronas rubrik ("Dina kunder har inte glömt dig."). */
    rubrik: "De vill komma tillbaka. Men de glömmer att boka.",
    /**
     * Ägarens sida och luckan i en rad. Ersatte 2026-10-26 sektionen "Och du
     * hinner inte påminna dem" (Vardag), som sa samma sak en gång till.
     */
    text: "Och du hinner inte påminna alla. Bokningssystemet påminner bara om tider som redan är bokade.",
    tidslinje: [
      { vecka: "Vecka 1", handelser: [{ ikon: "nojd", text: "Nöjd efter besöket" }], bokning: "tanker" },
      { vecka: "Vecka 3", handelser: [{ ikon: "jobb", text: "Full fart på jobbet" }], bokning: "skjutsUpp" },
      {
        vecka: "Vecka 6",
        handelser: [
          { ikon: "jobb", text: "Full fart på jobbet" },
          { ikon: "familj", text: "Hämtning, läxor, träning" },
        ],
        bokning: "skjutsUpp",
      },
      {
        vecka: "Vecka 10",
        handelser: [
          { ikon: "jobb", text: "Full fart på jobbet" },
          { ikon: "familj", text: "Hämtning, läxor, träning" },
          { ikon: "vardag", text: "Vardagen rullar på" },
        ],
        bokning: "bortglomd",
      },
    ] as const,
    bokaNyTid: "Boka ny tid",
    skjutsUpp: "Skjuts upp",
    bortglomd: "Bortglömd",
    beskrivning:
      "Tidslinje: vecka 1 är kunden nöjd och tänker boka en ny tid. Vecka 3 och 6 skjuts det upp när jobbet och familjen tar tid. Vecka 10 är det bortglömt.",
  },

  /**
   * PROBLEMPITCH, INTE PRODUKTPITCH (2026-10-23): sidan målar upp besökarens
   * problem så att de känner igen sig – och först sedan, konkret, vad Respark
   * gör och hur det har gått för kunderna (kundcasen). Produkten pratar inte
   * om sig själv.
   */

  saFungerarDet: {
    rubrik: "Så fungerar det.",
    /**
     * Fördelen, i en rad under rubriken: lätt att komma igång, och sedan blir
     * uppföljningen gjord (2026-10-26). Skillnaden mot bokningssystemet står nu
     * under tidslinjens rubrik i stället.
     */
    text: "Lätt att komma igång. Sedan blir uppföljningen gjord, utan att du behöver komma ihåg den.",
    /** Samma ordning som vyerna i illustrationer/StegVyer.tsx (STEGVYER). */
    steg: [
      {
        titel: "Lägg in dina kunder",
        text: "Listor från Bokadirekt, som du redan har. Inget att byta.",
      },
      {
        titel: "Välj när SMS:en ska gå ut",
        text: "Några dagar efter besöket, eller när det har gått länge. Sedan sköts resten av sig självt.",
      },
      {
        titel: "Se vilka som kommer tillbaka",
        text: "Du ser vilka som bokade efter SMS:et.",
      },
    ],
    /**
     * Produktbilderna, ett per steg (illustrationer/StegVyer.tsx). Vardagsord
     * och få, stora saker sedan 2026-11-11 – inga produktord som "importera",
     * "kolumner", "utskick" eller "uppföljning". Ska stämmas av mot produkten.
     */
    vyer: {
      kunder: {
        titel: "Dina kunder",
        lista: "Listan från Bokadirekt",
        klar: "Klar",
        senast: (manad: string) => `Senast här i ${manad}`,
      },
      nar: {
        titel: "När ska SMS:et gå ut?",
        val: ["Några dagar efter besöket", "När det har gått 3 månader"],
        sjalv: "SMS:en går ut av sig själva",
      },
      bokade: {
        titel: "Bokade igen",
        text: "De här bokade efter SMS:et",
        bokade: (datum: string) => `Bokade ${datum}`,
      },
    },
    /** Platshållare under rubriken tills det är bestämt vilken hjälp nya kunder får. */
    uppstartSaknas: "Här står löftet om hjälp att komma igång, t.ex. \"Vi lägger in kundlistan åt dig\", när det är bestämt (sajt.uppstartshjalp).",
    /** Stegraden överst på mobil: "Steg 2 av 3". */
    stegAv: (nr: number, antal: number) => `Steg ${nr} av ${antal}`,
  },

  /** Visas bara när sajt.video.url är ifylld. */
  video: {
    rubrik: "Hellre se än läsa?",
    text: `En kort film om hur ${p} fungerar.`,
  },

  kundcase: {
    /** Rubriken i två delar; den andra får accentfärg. Gäller alla kundcase, inte en enskild kund. */
    rubrik: { fore: "Så gick det för", efter: "våra kunder." },
    /** Rubrikens slut när det bara finns ett kundcase: kundens namn, inte "våra kunder". */
    rubrikEn: (kund: string) => `${kund}.`,
    /** Rubrikerna i kortet: hur vi hjälpte kunden, och panelen med siffrorna. */
    ramar: { problem: "Problemet", losning: "Det vi gjorde", siffror: "I siffror" },
    /** En samlad platshållare som räknar upp det som saknas. */
    platshallare: {
      inledning: "Fylls i före lansering, med kundens godkännande:",
      citat: "citat",
      logotyp: "logga",
      resultat: "verifierade resultat",
    },
  },

  pris: {
    /** Rubriken räcker – ingressen och raden under planens namn togs bort 2026-10-23 (mindre text). */
    rubrik: "Ett enkelt pris.",
    /** Visas i stället för beloppet när sajt.pris.visning är "dold". */
    dold: {
      rubrik: "Pris kommer snart",
    },
    /** Platshållare i priskortet när det inte finns någon registrerings- eller betallänk. */
    saknarLank: "Knappen visas här när registreringslänken finns (sajt.lankar.komIgang).",
    preliminart: "Preliminärt pris",
    medlemspris: (forbund: string) => `Medlemspris för ${forbund}`,
    medlemserbjudande: (forbund: string) => `Särskilt erbjudande för medlemmar i ${forbund}`,
    rabatt: (procent: number) => `${procent} % medlemsrabatt`,
    ordinarie: "Ordinarie",
    per: (period: string) => `per ${period}`,
    smsIngar: (antal: number, period: string | null) =>
      period ? `${antal} SMS ingår per ${period}` : `${antal} SMS ingår`,
    pafyllning: (pris: string) => `Fler SMS: ${pris} styck`,
    /** Under antalet SMS: hur många oanvända som följer med till nästa månad. */
    sparade: (antal: number, period: string) => `Blir det SMS över sparas upp till ${antal} till nästa ${period}.`,
    ingarRubrik: "Det här ingår",
    ingar: [
      "SMS några dagar efter besöket",
      "SMS när det har gått länge sedan sist",
      "Se vilka som bokar efter SMS:et",
      "Personlig hjälp att komma igång",
    ],
    cta: "Kom igång",
    /** Knappen när en provperiod finns. */
    ctaProvperiod: (dagar: number) => `Testa gratis i ${dagar} dagar`,
    /** Det som sänker tröskeln, under priset (och i avslutningen). */
    trygghet: {
      bindning: "Ingen bindningstid – avsluta när du vill",
      provperiod: (dagar: number) => `Gratis i ${dagar} dagar`,
      provperiodSaknas: "Provperioden visas här när den är bestämd (sajt.pris.provperiodDagar).",
    },
  },

  /**
   * Frågorna, ordnade efter vad en ny kund undrar mest. Svar som bygger på
   * något som inte är bestämt eller granskat är utkast (utkast: true) och
   * visas bara när platshållare är på.
   */
  fragor: {
    rubrik: "Vanliga frågor.",
    /** Under rubriken, när det finns ett telefonnummer eller en mejladress. */
    kontakt: (telefon: string | null, epost: string | null) =>
      telefon && epost
        ? `Hittar du inte svaret? Ring ${telefon} eller mejla ${epost}.`
        : telefon
          ? `Hittar du inte svaret? Ring oss på ${telefon}.`
          : epost
            ? `Hittar du inte svaret? Mejla oss på ${epost}.`
            : null,
    utkast: "Utkast",
    lista: [
      {
        fraga: "Måste jag byta bokningssystem?",
        svar: "Nej. Har du Bokadirekt behåller du det och bokar precis som i dag.",
      },
      {
        fraga: "Fungerar det med mitt bokningssystem?",
        svar: svarAnnatSystem,
      },
      {
        fraga: "Blir inte kunderna störda?",
        svar: "Du bestämmer när SMS:en går ut och hur ofta. De är skrivna med dina ord och kundens namn, som om du hade skrivit dem själv.",
      },
      {
        fraga: "Hur får jag in mina kunder?",
        svar: [
          sajt.uppstartshjalp,
          "Du tar ut två listor från Bokadirekt och lägger in dem: en med dina kunder och en med deras bokningar.",
        ]
          .filter(Boolean)
          .join(" "),
      },
      sajt.uppstartshjalp
        ? {
            fraga: "Behöver jag kunna något tekniskt?",
            svar: `Nej. ${sajt.uppstartshjalp} Sedan går SMS:en ut av sig själva.`,
          }
        : {
            fraga: "Behöver jag kunna något tekniskt?",
            svar: "Internt utkast: svaret skrivs när det är bestämt vilken hjälp nya kunder får att komma igång (sajt.uppstartshjalp).",
            utkast: true,
          },
      ...(sajt.pris.ingenBindningstid
        ? [{ fraga: "Kan jag avsluta när jag vill?", svar: "Ja. Det finns ingen bindningstid." }]
        : []),
      {
        fraga: "Vad händer om mina SMS tar slut?",
        svar: `${sajt.pris.inkluderadeSms} SMS ingår varje ${sajt.pris.period}. När du har nått din månadsgräns pausas de automatiska utskicken tills nästa månads SMS blir tillgängliga.`,
      },
      {
        /**
         * Ärligt om svar (2026-11-12): det finns ingen inkorg för svar i
         * tjänsten. Ändra svaret om det byggs. Hur man tackar nej till fler
         * SMS är en egen fråga och läggs till när lösningen är bestämd.
         */
        fraga: "Vad händer om en kund svarar på SMS:et?",
        svar: `I dag kommer svaret inte fram till dig. ${p} har ingen inkorg, så du kan inte läsa eller svara på SMS i ${p}. Därför ska SMS:et säga hur kunden når dig, till exempel med en länk för att boka eller ditt telefonnummer.`,
      },
      {
        fraga: "Får jag skicka SMS till mina kunder?",
        svar: "Utkast: svaret skrivs när frågan är utredd.",
        utkast: true,
      },
      {
        fraga: "Passar det mig?",
        svar: "Det passar dig vars kunder brukar komma tillbaka, som behandlare, kliniker, salonger och spa.",
      },
      {
        fraga: "Hur hanteras personuppgifter?",
        svar: "Utkast: svaret skrivs när integritetspolicyn är klar.",
        /** Utkast visas bara när visaPlatshallare är true. */
        utkast: true,
      },
    ] as { fraga: string; svar: string; utkast?: boolean }[],
  },

  /** Sektionen "Vi som står bakom" (sektioner/Team.tsx). */
  team: {
    rubrik: `Vi som står bakom ${p}.`,
    text: "Vill du hellre prata än läsa? Mejla oss, så svarar vi själva.",
    ring: (nummer: string) => `Ring ${nummer}`,
    mejla: "Mejla",
    /** Platshållare per person: vad som saknas i sajt.team. */
    saknas: (falt: string[]) => `Fylls i: ${falt.join(", ")}.`,
    falt: { roll: "roll", bild: "bild", telefon: "telefon" },
  },

  komIgang: {
    rubrik: "Dina kunder har redan hittat dig. Hjälp dem att hitta tillbaka.",
    /**
     * Två vägar in (2026-12-06): den som har Bokadirekt bokar ett
     * uppstartsmöte, den som har ett annat bokningssystem anmäler intresse
     * med ett mejl. Ingen av vägarna leder till registrering eller betalning.
     * Lova ingen rabatt och nämn inget annat system vid namn förrän det är bestämt.
     */
    fraga: "Vilket bokningssystem använder du?",
    /**
     * Korten ska gå att läsa på ett ögonblick (2026-12-07: för mycket text,
     * allt ville ha uppmärksamhet). En mening per kort och en knapp. Kortet
     * för Bokadirekt är det starka; det andra är tystare, med erbjudandet som
     * enda accent. Erbjudandets hela villkor står i frågan "Fungerar det med
     * mitt bokningssystem?" (svarAnnatSystem), dit länken under knappen går.
     */
    bokadirekt: {
      rubrik: "Jag använder Bokadirekt",
      text: "Boka ett kostnadsfritt uppstartsmöte, så hjälper vi dig att komma igång.",
    },
    annat: {
      rubrik: "Jag använder ett annat bokningssystem",
      text: "Anmäl intresse, så hör vi av oss när vi har stöd för ditt bokningssystem.",
      knapp: "Anmäl intresse",
      /** Erbjudandet i en etikett (sajt.pris.intresseerbjudande). Antalet månader skrivs med bokstäver upp till tolv. */
      erbjudande: (procent: number, manader: string) => `${procent} % rabatt i ${manader} månader`,
      /** Den tysta länken under knappen, till villkoren bland frågorna. */
      erbjudandeVillkor: "Så fungerar rabatten",
      /** Mejlet som knappen öppnar: ämnet och det förifyllda brevet. */
      amne: `Intresse för ${sajt.produktnamn} – annat bokningssystem`,
      brev: `Hej!\n\nJag är intresserad av ${sajt.produktnamn}.\n\nBokningssystem: \nVerksamhet: \nNamn: \nTelefon: \n`,
    },
    cta: "Kom igång",
  },

  /**
   * Bokningen av ett uppstartsmöte (komponenter/Bokning.tsx): knappen, och
   * panelen med kalendern som glider in från höger.
   */
  bokning: {
    knapp: "Boka uppstartsmöte",
    /** Kortare, där platsen är liten (menyn och mobilens knapprad). */
    kort: "Boka möte",
    rubrik: "Boka ett uppstartsmöte",
    undertext: (minuter: number) => `${minuter} minuter. Välj en tid som passar dig.`,
    stang: "Stäng",
    laddar: "Kalendern laddas …",
    /** Om kalendern inte går att visa i panelen. */
    nyFlik: "Öppna kalendern i en ny flik",
    /** Över knappen under teamkorten. */
    teamRad: "Hellre ses? Boka en tid, så går vi igenom allt tillsammans.",
  },

  /** Knappraden längst ner på mobilen (sektioner/MobilKnappar.tsx). */
  mobilKnappar: { komIgang: "Kom igång", ring: "Ring oss" },

  /**
   * JÄMFÖRELSESIDAN (/jamforelse, test 2026-11-16, omgjord 2026-11-17 efter
   * ett underlag om positioneringen). Budskapet: ditt bokningssystem påminner om tider som
   * redan är bokade – Respark hjälper kunden att boka nästa. Ordning:
   * rubriken → tidslinjen (en påminnelse eller flera, och
   * vad som händer när kunden bokar) → kundlistan och kalendern → det du får
   * → jämförelsen → så gick det för kunden → frågor → kom igång.
   *
   * Ärlighet: vi pekar inte ut något bokningssystem och säger
   * inte att andra saknar något – jämförelsen säger "Varierar". Tidslinjen
   * visar hur det fungerar, inte hur många som bokar. Inget om funktioner som
   * inte finns än (kampanjer till gamla kunder, fler kopplingar).
   */
  jamforelse: {
    meta: {
      titel: `Varför ${p}?`,
      beskrivning:
        "Ditt bokningssystem påminner om tider som redan är bokade. Respark hjälper kunden att boka nästa. Se skillnaden.",
    },
    /**
     * Första skärmen (2026-11-17): rubriken säger vad som jämförs, och bilden
     * visar Respark som kärnan med bokningssystemen i en bana runt omkring
     * (jamforelse/Navet.tsx).
     */
    hero: {
      rubrik: {
        fore: "Ditt bokningssystem påminner om bokade tider.",
        markerad: `${p} får kunden att boka igen.`,
      },
      text: `${p} fungerar med Bokadirekt i dag. Inget att byta.`,
      /** Knappen som scrollar ner till scenen med kundlistan och kalendern. */
      seHur: "Se hur det fungerar",
    },

    /** Banan med bokningssystem runt Respark (jamforelse/Navet.tsx). */
    navet: {
      kundlista: "Din kundlista",
      /**
       * Under bilden. Säger bara det som stämmer i dag (2026-12-04): det
       * fungerar med Bokadirekt. Nämn inget annat system förrän det fungerar.
       */
      forklaring: `Du tar ut dina listor ur Bokadirekt och lägger in dem i ${p}.`,
      fotnot: `${p} är en egen tjänst och har inget samarbete med Bokadirekt.`,
      beskrivning: (system: string) =>
        `${p} i mitten. Runt omkring snurrar ${system} och en kundlista. Små prickar går från dem in till ${p}.`,
    },

    /**
     * Scenen med kundlistan och kalendern (jamforelse/KunderOchKalender.tsx),
     * sedan 2026-11-16 i stället för telefonerna: ägarens sida, inte kundens.
     * Kunderna i listan bleknar när de inte bokar, vaknar när SMS:et går ut,
     * och varje kund som bokar igen landar som en tid i kalendern.
     */
    scen: {
      /** Ankaret som första skärmens knapp "Se hur det fungerar" pekar på. */
      ankare: "sa-ser-det-ut",
      rubrik: "Kunderna glider iväg. Kalendern fylls igen.",
      text: "Så här ser det ut för dig. Scrolla, så går tiden.",
      /** De tre delarna av berättelsen, i ordning. Den aktiva markeras. */
      faser: ["Kunderna glömmer att boka", `${p} skickar SMS`, "Lediga tider fylls"],
      /** Samma tre delar, kortare, för mobilen (en rad var). */
      faserKorta: ["Glömmer boka", "SMS skickas", "Tider fylls"],
      lista: {
        titel: "Dina kunder",
        senast: (manad: string) => `Senast här i ${manad}`,
      },
      kalender: {
        titel: "Din vecka",
        dagar: ["Mån", "Tis", "Ons", "Tor", "Fre"],
        tider: ["09", "11", "13", "15"],
        bokad: "Bokad",
        ledig: "Ledig",
      },
      /**
       * Påhittade kunder. `kort` står i kalendern, `senast` i listan. `dag`
       * och `tid` är rutan i kalendern (index i dagar/tider) som kunden
       * bokar – får inte krocka med de redan bokade rutorna i komponenten.
       * `bokar: false` = kunden får SMS:et men bokar inte i exemplet (alla
       * bokar inte, och bilden ska inte se ut som ett löfte).
       */
      kunder: [
        { initialer: "AL", namn: "Anna Lindqvist", kort: "Anna L.", senast: "mars", dag: 0, tid: 1, bokar: true },
        { initialer: "JB", namn: "Johan Berg", kort: "Johan B.", senast: "februari", dag: 2, tid: 3, bokar: false },
        { initialer: "SK", namn: "Sara Karlsson", kort: "Sara K.", senast: "januari", dag: 1, tid: 3, bokar: true },
        { initialer: "MN", namn: "Maria Nilsson", kort: "Maria N.", senast: "mars", dag: 4, tid: 2, bokar: true },
        { initialer: "EH", namn: "Emil Holm", kort: "Emil H.", senast: "februari", dag: 3, tid: 0, bokar: false },
      ],
      exempelText: "Ett exempel. Du väljer själv när SMS:en ska gå ut.",
      beskrivning:
        "Kundlistan till vänster och din vecka till höger. När tiden går bleknar kunderna som inte bokat. Sedan går ett SMS ut till var och en. Några bokar igen: de lyser upp, och en ledig tid i veckan fylls med kundens namn.",
    },

    /**
     * Själv eller med Respark (jamforelse/SjalvMotRespark.tsx, 2026-11-17).
     * Jämför jobbet, inte funktioner: vad ägaren måste göra själv utan
     * Respark (stämmer oavsett bokningssystem), mot att ställa in det en gång.
     * Ersätter funktionstabellen ("Varierar") och "Det här gör Respark åt dig".
     * Inget påstås om vad andra system kan eller inte kan.
     */
    sjalv: {
      rubrik: "Du kan göra allt själv. Eller låta Respark göra det.",
      text: "Bokningssystemet sköter tiderna som redan är bokade. Respark sköter resten.",
      utan: {
        etikett: `Utan ${p}`,
        titel: "Du gör allt själv. Varje månad.",
        steg: [
          "Komma ihåg vilka som inte har bokat",
          "Ta fram listan ur bokningssystemet",
          "Skriva ett SMS",
          "Skicka det till alla på listan",
          "Göra om allt nästa månad",
          "Gissa vad som fungerade",
        ],
        tid: "Tar tid. Och det är lätt att glömma.",
      },
      med: {
        etikett: `Med ${p}`,
        titel: "Du ställer in det en gång.",
        duGor: "Välj dagar och skriv ditt SMS",
        sedan: `Sedan sköter ${p} resten:`,
        steg: [
          "Hittar kunderna som inte har bokat",
          "Skickar SMS på dagarna du har valt",
          "Visar vem som bokade, och vilken dag som fungerar bäst",
          "Fungerar med Bokadirekt",
        ],
      },
    },

    /** Frågor för jämförelsesidan (samma Dragspel som startsidan). */
    fragor: {
      rubrik: "Frågor om skillnaden.",
      lista: [
        {
          fraga: "Jag har redan Bokadirekt. Varför behöver jag Respark?",
          svar: `Bokadirekt är bra på bokningar och påminnelser om bokade tider. ${p} är gjort för en annan sak: att kunder som inte har bokat igen ska göra det. Du kan använda båda.`,
        },
        {
          fraga: "Måste jag byta bokningssystem?",
          svar: "Nej. Har du Bokadirekt behåller du det och bokar precis som i dag.",
        },
        {
          fraga: "Fungerar det med mitt bokningssystem?",
          svar: svarAnnatSystem,
        },
        {
          fraga: "Är fler SMS alltid bättre?",
          svar: `Nej. Det viktiga är rätt SMS på rätt dag. Olika dagar fungerar olika bra, och i ${p} ser du vilka som fungerar för dina kunder.`,
        },
        {
          fraga: "Kan jag se vilka SMS som fungerar bäst?",
          svar: "Ja. Du ser vilka som bokade efter SMS:et, och vilken dag SMS:et gick ut.",
        },
        {
          fraga: "Vad kostar det?",
          svar: `${sajt.pris.ordinarie} kr i månaden ${sajt.pris.momstext}, med ${sajt.pris.inkluderadeSms} SMS.`,
        },
      ],
    },

  },

  sidfot: {
    /** Slogan överst i sidfoten – svensk version av "Bring your customers back." */
    rubrik: "Få tillbaka dina kunder.",
    rubrikProdukt: "Tjänsten",
    rubrikKontakt: "Kontakt",
    rubrikJuridik: "Information",
    integritet: "Integritetspolicy",
    foretagsuppgifter: "Företagsuppgifter",
    /** Längst ner, före företagets namn: "Respark är en tjänst som tillhandahålls av Khyte Automations." */
    tillhandahallsAv: (produkt: string) => `${produkt} är en tjänst som tillhandahålls av`,
  },
};
