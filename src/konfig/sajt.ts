/**
 * CENTRAL KONFIGURATION – allt som ofta ändras finns här.
 *
 * Produktnamn, färger, priser, länkar, förbund och kundcase styrs från den
 * här filen. Texterna ligger i src/innehall/texter.ts och läser namnet
 * härifrån, så ett namnbyte slår igenom överallt (logga, rubriker, metadata,
 * OG-bild).
 *
 * Grundregel: inget här får påstå något som inte är bekräftat. Obekräftade
 * värden står som null eller med visning "dold" tills de är beslutade.
 */

/** Hur priset visas på sidan. */
export type Prisvisning =
  /** Inga belopp syns – bara texten om ett enkelt upplägg. Standard tills priset är beslutat. */
  | "dold"
  /** Beloppen syns med etiketten "Preliminärt pris". För intern granskning. */
  | "preliminar"
  /** Beloppen syns som slutgiltiga. Först när pris, period och villkor är beslutade. */
  | "bekraftad";

/** Ett förbund eller en organisation som får ett eget erbjudande via ?partner=slug. */
export type Partner = {
  /** Det som står i länken: exempel.se/?partner=slug. Små bokstäver, inga mellanslag. */
  slug: string;
  /** Namnet som visas för besökaren, t.ex. "Svenska Exempelförbundet". */
  namn: string;
  /** Medlemsrabatt i procent. null = ingen rabatt visas, bara att erbjudandet finns. */
  rabattProcent: number | null;
  /**
   * Sätt true FÖRST när samarbetet är bekräftat. Ett förbund som inte är
   * aktivt visas aldrig – sidan beter sig då som en vanlig besökare.
   */
  aktiv: boolean;
  /** Fungerar bara under utveckling (npm run dev), aldrig på den publicerade sidan. */
  endastUtveckling?: boolean;
  /** Egen betallänk för medlemmar (t.ex. Stripe Payment Link med rabattkod). */
  betalningslank?: string | null;
};

/** Ett resultat i kundcaset. Lägg bara in siffror som är verifierade och godkända av kunden. */
export type Kundresultat = {
  varde: string;
  etikett: string;
  /** Vilken period siffran gäller, t.ex. "mars–maj 2026". */
  period: string;
};

/**
 * Ett kundcase i sektionen Kundcase. Det första i listan visas stort, resten
 * som mindre kort under. Fyll bara i material som kunden har godkänt.
 *
 * En kort kundröst räcker också: kund, verksamhet, citat (och gärna logga),
 * utan problem, lösning eller siffror. Påhitta aldrig namn, citat, siffror
 * eller betyg.
 */
export type Kundcase = {
  kund: string;
  /** Vad de gör och var, t.ex. "Osteopati i Borås". Står överst på kortet. */
  verksamhet: string;
  /**
   * Hur vi hjälpte dem, i en kort mening var (ELI5): problemet de hade och det
   * vi gjorde. Bara det som är sant. Kan utelämnas för en kort kundröst.
   */
  problem?: string;
  losning?: string;
  /** Logotyp i public/. Bara med tillåtelse. */
  logotyp: { src: string; alt: string; bredd: number; hojd: number } | null;
  /** Godkänt citat. null tills kunden har godkänt texten. Ändra aldrig orden i ett citat. */
  citat: { text: string; namn: string; roll: string; bild?: { src: string; alt: string } } | null;
  /** Verifierade resultat. Tom lista = inga siffror visas. */
  resultat: Kundresultat[];
  /**
   * Hur siffrorna räknades, i en eller två korta meningar under siffrorna.
   * Säg vad som räknades – och att det inte bevisar att SMS:et orsakade
   * bokningen.
   */
  matning?: string;
  /**
   * Kundens egen video (YouTube, Vimeo eller mp4 i public/). Lägg bara in en
   * riktig video som kunden har godkänt att vi visar. null = ingen video.
   */
  video?: {
    url: string;
    /** Beskriver videon för skärmläsare, t.ex. "Mattias berättar om Respark". */
    titel: string;
    /** true om videon är filmad på höjden (selfie med mobilen). */
    staende?: boolean;
  } | null;
};

/**
 * En av oss som står bakom tjänsten, i sektionen "Vi som står bakom".
 * Fält som är null visas som platshållare (när visaPlatshallare är på).
 */
export type Teammedlem = {
  namn: string;
  /** T.ex. "Kundkontakt". null = inte ifyllt. */
  roll: string | null;
  /** Porträtt i public/, beskuret till 4:5 (t.ex. 960 × 1200) med ansiktet i mitten. T.ex. { src: "/team/erik.jpg", alt: "Erik" }. */
  bild: { src: string; alt: string } | null;
  /** Telefonnummer som det skrivs, t.ex. "070-123 45 67". Blir en ring-länk. */
  telefon: string | null;
  epost: string | null;
};

export const sajt = {
  /** Produktens namn. Byt här – det slår igenom på hela sidan. */
  produktnamn: "Respark",

  /** Sajtens adress utan avslutande snedstreck. Används i metadata, sitemap och OG-bild. */
  doman: "https://www.respark.se",

  /** Får sökmotorer indexera sidan? På sedan lanseringen 2026-12-06. */
  indexera: true,

  /**
   * Visar tydligt markerade platshållare för material som saknas (kundcitat,
   * logga, video, utkast i FAQ). Sätt false före lansering – då döljs allt
   * som inte är ifyllt. false sedan 2026-11-12, eftersom sidan är live: sätt
   * true tillfälligt (lokalt) för att se vad som saknas.
   */
  visaPlatshallare: false,

  /** Kontaktadress som visas i sidfoten och vid frågorna. null = visas inte. Fyll bara i en riktig adress. */
  kontaktEpost: null as string | null,

  /**
   * Telefonnummer för "Ring oss" (mobilens knapprad, avslutningen och
   * frågorna). null = första numret i teamet används, och finns inget visas
   * ingen ring-knapp.
   */
  kontaktTelefon: null as string | null,

  /**
   * Vi som står bakom tjänsten (sektionen Team). Namn, roll, bild och telefon fylls i när de finns.
   * Inga telefonnummer sedan 2026-12-01: då visas ingen "Ring oss"-knapp någonstans.
   */
  team: [
    { namn: "Erik", roll: "Medgrundare", bild: { src: "/team/erik.jpg", alt: "Erik" }, telefon: null, epost: "erik@khyte.se" },
    { namn: "Hai", roll: "Medgrundare", bild: { src: "/team/hai.jpg", alt: "Hai" }, telefon: null, epost: "hai@khyte.se" },
  ] as Teammedlem[],

  /**
   * Den som tillhandahåller tjänsten: i sidfoten ("Respark är en tjänst som
   * tillhandahålls av …") och på sidan /foretagsuppgifter. Respark är en
   * produkt, inget eget bolag: Khyte Automations är en enskild
   * näringsverksamhet (beslut 2026-12-06). Skriv aldrig "AB".
   *
   * null = raden visas inte. Fyll bara i det som är bekräftat – hitta inte på
   * adress, organisationsnummer eller momsnummer.
   *
   * Adressen, organisationsnumret och momsnumret skrivs INTE här: för en
   * enskild firma är de ägarens personliga uppgifter och ska inte ligga i
   * koden. De sätts som miljövariabler i Vercel och läses i lib/foretag.ts:
   * FORETAG_ADRESS (rader åtskilda med |), FORETAG_ORGNR, FORETAG_MOMSNR,
   * FORETAG_EPOST. Fälten nedan används bara om variabeln saknas.
   */
  foretag: {
    namn: "Khyte Automations" as string | null,
    /** Företagsformen, efter namnet på /foretagsuppgifter. */
    form: "enskild näringsverksamhet" as string | null,
    /** Bolagets webbplats. Namnet blir en länk dit. */
    webbplats: "https://khyte.se" as string | null,
    /** För en enskild firma är organisationsnumret ägarens personnummer: ägarens beslut om det ska stå här. */
    orgnr: null as string | null,
    momsnr: null as string | null,
    /** Postadress, en rad per element. */
    adress: null as string[] | null,
    /** Adressen för frågor om företaget och om personuppgifter (ägarens val 2026-12-06). null = teamets adresser visas. */
    epost: "hai@khyte.se" as string | null,
  },

  /**
   * Löftet om hjälp att komma igång, t.ex. "Vi lägger in kundlistan åt dig."
   * null = inte bestämt: steg 1 och frågorna beskriver då att man laddar upp
   * listan själv, och en platshållare visar var löftet ska stå.
   */
  uppstartshjalp: "Du börjar med ett kort möte med oss. Där hjälper vi dig att komma igång." as string | null,

  /**
   * Färgerna läses in som CSS-variabler i layout.tsx. Ljusa tonerna är
   * bakgrunder, `text`/`textSekundar` är brödtext och `accentMork` används när
   * accentfärgen bär text eller knappar. accentMork är vald så att den klarar
   * WCAG AA (4,5:1) både mot vitt och mot den ljusa accentytan – kontrollera
   * kontrasten om den byts.
   *
   * Accenten är beige-brun (kamel + kaffebrun) sedan 2026-10-20. Terrakotta
   * (#C86A4A / #AB4E2C) upplevdes som för orange.
   *
   * textSekundar är mörkare sedan 2026-10-23 (#6B625C → #5E5650, 5,6:1 → 6,8:1
   * mot bakgrunden), eftersom målgruppen ofta är 50+ och läser mycket grå text.
   *
   * framgang (djup skogsgrön, 2026-10-23) är sidans enda markeringsfärg och
   * betyder alltid "det blev bra": bokat och bockar för det som ingår. Den
   * används aldrig på stora ytor eller knappar.
   * Kontrast 5,9:1 mot bakgrunden. Knapparna är nästan svarta (textfärgen).
   */
  farger: {
    bakgrund: "#FAF8F5",
    yta: "#FFFFFF",
    sand: "#F2EDE7",
    text: "#292522",
    textSekundar: "#5E5650",
    accent: "#A98463",
    accentMork: "#86603F",
    framgang: "#2F6B4F",
    /**
     * Detaljfärgen (test 2026-11-17, gren jamforelse): små detaljer runt om
     * på sidan – understrykningen i heron, stegens siffror och linjer,
     * kundcasets siffror, ikonerna i fördelarna och kontaktuppgifterna. Aldrig
     * hela sektioner. Satt till samma skogsgröna som framgang. Sätt
     * "#86603F" (accentMork) för att se hur det var innan.
     */
    detalj: "#2F6B4F",
  },

  /**
   * Uppstartsmötet som besökaren kan boka, i en panel med Calendly (samma
   * upplägg som "Boka samtal" på khyte.se). Länken är Hais Calendly-möte från
   * hans inbäddningskod (2026-11-11), med hans orange knappfärg ff9d5a.
   * Färgen i länken vinner över sidans färger (se lib/bokning.ts).
   * url null = inga bokningsknappar visas.
   */
  uppstartsmote: {
    url: "https://calendly.com/hai-khyte/30min?primary_color=ff9d5a" as string | null,
    /**
     * Mötets längd i minuter, som det står i Calendly: 30 (länken är
     * Calendlys 30-minutersmöte). Ändra bara tillsammans med mötet i Calendly.
     */
    minuter: 30,
    /**
     * Var en egen knapp "Boka möte" visas BREDVID "Kom igång". Sedan
     * 2026-12-06 öppnar "Kom igång" själv bokningen (KomIgangKnapp), så en
     * knapp till på samma plats vore samma sak två gånger: av i menyn och i
     * mobilens knapprad. Priskortet har bara den här knappen, och avslutningen
     * visar den alltid i kortet för Bokadirekt (avslutning används inte längre).
     */
    platser: {
      meny: false,
      priskort: true,
      avslutning: false,
      team: false,
      mobilKnappar: false,
    },
  },

  lankar: {
    /**
     * Registreringen i produkten – dit alla "Kom igång"-knappar leder.
     * null tills registreringen finns: då leder knapparna till prisdelen och
     * priskortet visar en platshållare i stället för en knapp. (Det finns
     * ingen intresseanmälan längre – den togs bort 2026-10-20.)
     */
    komIgang: null as string | null,
    /**
     * Inloggning i produkten. null = ingen "Logga in"-länk visas.
     * Produkten ligger på app.respark.se sedan 2026-12-02.
     */
    loggaIn: "https://app.respark.se/login" as string | null,
    /**
     * Betalsida, t.ex. en Stripe Payment Link. Används bara när priset är
     * "bekraftad" – annars går priskortets knapp till komIgang.
     */
    betalning: null as string | null,
  },

  /** Priset sedan 2026-10-24: 695 kr per månad exkl. moms, 100 SMS, upp till 25 sparas till nästa månad. */
  pris: {
    visning: "bekraftad" as Prisvisning,
    /** Ordinarie pris i kronor. 0 = inte beslutat (syns bara när visning inte är "dold"). */
    ordinarie: 695,
    /** Betalningsperiod. */
    period: "månad",
    /** Visas efter priset. */
    momstext: "exkl. moms",
    /** Antal SMS som ingår per period. 0 = inte beslutat. */
    inkluderadeSms: 100,
    /** Hur många oanvända SMS som högst följer med till nästa period. 0 = inga. */
    sparadeSms: 0,
    /** true = "N SMS ingår per månad", false = "N SMS ingår". */
    smsPerPeriod: true,
    /** Pris per extra SMS-del i kronor. null = visas inte. Kostnaden är inte verifierad. */
    pafyllningPerSms: null as number | null,
    /** Ingen bindningstid – kunden kan avsluta när den vill. Bekräftat 2026-10-23. */
    ingenBindningstid: true,
    /**
     * Erbjudandet till den som anmäler intresse med ett annat bokningssystem
     * än Bokadirekt (beslut 2026-12-06; 20 % sedan 2026-12-07, först 25 %): rabatt på det ordinarie priset under
     * de första månaderna, räknat från att abonnemanget startar, när systemet
     * har fått stöd. Gäller inte extra SMS. null = erbjudandet visas inte.
     */
    intresseerbjudande: { rabattProcent: 20, manader: 6 } as { rabattProcent: number; manader: number } | null,
    /** Gratis provperiod i dagar. null = inte bestämd (en platshållare visar var den ska stå). */
    provperiodDagar: null as number | null,
  },

  /**
   * Förbund med eget erbjudande. Besökare som kommer via
   * exempel.se/?partner=slug ser förbundets namn och medlemspriset.
   * Visa aldrig ett förbund innan samarbetet är bekräftat.
   */
  partners: [
    {
      slug: "demo",
      namn: "Exempelförbundet",
      rabattProcent: 20,
      aktiv: true,
      endastUtveckling: true,
    },
  ] as Partner[],

  /** Kundcasen, i den ordning de visas. Det första visas stort. Tom lista = sektionen visas inte. */
  kundcase: [
    {
      kund: "Osteopaticentrum",
      verksamhet: "Osteopati i Borås",
      problem: "Patienterna mådde bättre och tänkte boka igen. Men alla bokade inte en ny tid.",
      losning: "Ett SMS med Mattias egna ord några dagar efter besöket, med en länk för att boka.",
      logotyp: { src: "/kundcase/osteopaticentrum-logga.png", alt: "Osteopaticentrum", bredd: 696, hojd: 283 },
      citat: {
        text: "Det handlar inte bara om att fylla kalendern, utan också om att skapa kontinuitet, bygga förtroende och hjälpa kunden att prioritera sitt välmående.",
        namn: "Mattias Hietala",
        roll: "Grundare, Osteopaticentrum",
        bild: { src: "/kundcase/mattias-hietala.png", alt: "Mattias Hietala" },
      },
      resultat: [
        {
          varde: "36",
          etikett: "bokningar från patienter som hade fått ett SMS",
          period: "Mätt under 30 dagar.",
        },
        {
          varde: "358",
          etikett: "patienter fick ett SMS under samma 30 dagar",
          period: "Mätt under 30 dagar.",
        },
      ],
      matning:
        "Så räknade vi: en bokning räknas om patienten hade fått ett SMS och bokade inom 30 dagar efter det. Några hade kanske bokat ändå.",
      /** Mattias video läggs här när den finns och han har godkänt den. */
      video: null,
    },
  ] as Kundcase[],

  video: {
    /** YouTube-, Vimeo- eller mp4-länk till förklaringsvideon. null = sektionen visas inte. */
    url: null as string | null,
  },

  /**
   * SIDAN "VARFÖR OSS" (/varfor-oss, test 2026-11-16, hette /jamforelse till 2026-11-17).
   *
   * Inget bokningssystem pekas ut i jämförelsen, och ingenting påstås saknas
   * hos andra – det som skiljer sig mellan system står som "Varierar".
   */
  jamforelse: {

    /**
     * Bokningssystemen som snurrar runt Respark på första skärmen. Vanliga i
     * branschen (skönhet, frisör, behandlare). Namnen står som TEXT.
     *
     * Loggor provades 2026-11-18 men togs bort samma dag: andra företags
     * loggor kan ge intryck av samarbete, och EasyPractice (villkor 7.1.2),
     * Fresha (användarvillkor), Mindbody (bara kunder/partner) och Cliniko
     * (ingen antydd relation) kräver tillstånd eller förbjuder det. Filerna
     * finns i git-historiken. Sätt `logga` igen bara med skriftligt tillstånd.
     *
     * Sedan 2026-12-04 visas bara Bokadirekt: det är systemet som fungerar
     * i dag. Lägg till ett system här först när det fungerar i produkten.
     * `webhooks` är en intern
     * anteckning om vad systemen själva erbjuder (lästa 2026-11-17) och visas
     * inte: Bokadirekt (tillägg 199 kr/mån, API & Webhooks 399 kr/mån),
     * EasyPractice, BokaMera och Mindbody har webhooks; Cliniko har API men
     * inga webhooks; Timma, Cliento och Planway inget publikt API; Fresha bara
     * en läskoppling för rapporter.
     */
    system: [
      { namn: "Bokadirekt", webhooks: true, logga: null },
    ] as {
      namn: string;
      webhooks: boolean;
      logga: { src: string; bredd: number; hojd: number } | null;
      medNamn?: boolean;
    }[],
  },
};
