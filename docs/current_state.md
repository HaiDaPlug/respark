# Respark – landningssida: nuläge

Senast uppdaterad: 2026-12-04

**Lansering 2026-12-04 (grenen `lansering-bokadirekt`):** sidan säger nu det
som stämmer i dag.

- **Bokadirekt.** Sidan säger att Respark fungerar med Bokadirekt i dag.
  Meningarna om att det fungerar med alla bokningssystem är borta, och
  bilden på Varför oss visar bara Bokadirekt (`sajt.jamforelse.system`).
  Lägg till ett system först när det fungerar i produkten.
- **Uppstartsmötet är vägen in.** "Boka uppstartsmöte" står nu i priskortet,
  i avslutningen och i mobilens knapprad (`sajt.uppstartsmote.platser`).
  "Kom igång" leder till priskortet, där knappen står. Löftet om hjälp att
  komma igång är ifyllt (`sajt.uppstartshjalp`).
- **Sajtens adress** är `https://www.respark.se` (`sajt.doman`), så att
  delningsbild, kanonisk adress och sitemap pekar rätt.
- **Kvar att göra:** se punkterna i pull requesten. Villkor och
  integritetspolicy är fortfarande utkast, mötets längd i Calendly ska
  stämma med `sajt.uppstartsmote.minuter`, och sidan indexeras inte
  (`sajt.indexera`).

One-page-landningssida för Respark: tidigare kunder får automatiska
påminnelser, och verksamheten ser vilka som kommer tillbaka. Den här
kodbasen är bara landningssidan. Själva produkten ligger i ett annat repo.

**Stack:** Next.js 16.4 (App Router, Cache Components), TypeScript strict,
Tailwind v4, Motion 14, Lucide. Ingen databas och inget API – sidan är helt
statisk.

**Status:** Verifierad lokalt men **inte publicerad**. Sidan visar
platshållare och indexeras inte förrän punkterna i
[Före publicering](#före-publicering) är klara.

**Nya sidan (gjord 2026-10-22–23 på grenen `hero-editorial`) ligger i `main` sedan 2026-10-24:** en ny hero över
hela skärmen, en berättelse som börjar med besökarens problem och en
editorial stil på resten av sidan. Se
[Editorial omgörning](#editorial-omgörning-gren-hero-editorial).

**Test 2026-11-10 på grenen `respark-3d` (inte i `main`):** mer djup och
rörelse på samma sida – telefonen i heron står i 3D, ett kundkort svävar
bredvid den, fönstret i "Så fungerar det" vrids och vänds i 3D, kundcasets
siffror räknas upp och gnistan svävar i 3D i avslutningen. Texter, färger
och ordning är desamma. Se [3D och rörelse](#3d-och-rörelse-gren-respark-3d).

> **Repot är publikt.** Interna anteckningar (beslut, siffror som inte är
> verifierade, prisresonemang, kundkontakter, godkännanden och
> varumärkesfrågor) skrivs bara i `docs/intern.md`. Den filen finns lokalt
> och står i `.gitignore`.

## Kom igång

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # enhetstester (Vitest)
npm run lint
npm run build && npm run start   # produktionsläge
```

Förbundslänken kan testas lokalt med `http://localhost:3000/?partner=demo`.
Demoförbundet fungerar bara med `npm run dev`, aldrig på den publicerade sidan.

## Var saker finns

| Vad | Fil |
| --- | --- |
| **Allt som ändras ofta:** namn, färger, pris, länkar, förbund, kundcase, video, flaggor | `src/konfig/sajt.ts` |
| All text på sidan | `src/innehall/texter.ts` |
| Designsystemet (färgtoken, typografi, skuggor, animationer) | `src/app/globals.css` |
| Sektionerna, i sidordning | `src/komponenter/sektioner/` (ordningen styrs i `src/app/page.tsx`) |
| Heronas scen (`HeroScen.tsx`) och produktillustrationerna (exempelvyer) | `src/komponenter/illustrationer/` |
| Knappar, behållare, rubriker, platshållare | `src/komponenter/ui/` |
| **Loggan** (gnista + svart ord): `Logga` (gnista + ord), `Gnista` (bara märket), `Ordmarke` (menystorlek). Konturerna ligger i `gnistaData.ts` och `loggaOrdData.ts` (genererade från `public/logos/respark-logga-svart.png`). SVG-text till delningsbild och hemskärmsikon: `loggaSvg.ts` | `src/komponenter/ui/` |
| Loggans originalfiler (PNG): `respark-logga-svart.png` (gnista + svart ord, den som används), `respark-logga-vit.png` (gnista + vitt ord), `respark-ord-svart.png` och `respark-ord-vit.png` (bara ordet), `respark-gnista.png` (bara märket) | `public/logos/` |
| Favicon (gnistan) och hemskärmsikon. `favicon.ico` (16/32/48 px, renderad från `icon.svg`) behövs för Safari och äldre webbläsare | `src/app/icon.svg`, `src/app/favicon.ico`, `src/app/apple-icon.tsx` |
| Logik med tester: förbund och pris. Vart "Kom igång" leder: `lankar.ts`. Startsidans intro: `intro.ts` | `src/lib/` |
| Kundcasets bilder (Osteopaticentrums logga, Mattias Hietalas porträtt) | `public/kundcase/` |
| Utkast till integritetspolicy och villkor | `src/app/integritetspolicy/`, `src/app/villkor/` |
| Delningsbild, robots, sitemap | `src/app/opengraph-image.tsx`, `robots.ts`, `sitemap.ts` |

## Sidans uppbyggnad

Varje sektion har ett eget jobb och förklarar inte flödet igen: vad du får →
känner du igen problemet → hur det fungerar → finns det på riktigt → vad det
kostar → frågor → kom igång. Budskapet är återbesök, inte SMS. Sektionerna
börjar direkt med sin rubrik, utan överrubriker (borttagna 2026-10-21).

0. **Intro** (bara startsidan, `src/lib/intro.ts`): först syns bara telefonen mitt på skärmen medan påminnelsen plingar in. Sedan glider telefonen till sin plats och rubriken kommer in ord för ord (uppåt, från oskärpa), och sist tonas menyn och pilen nedåt in. Hela introt tar knappt 4 sekunder. Det hoppas över vid länk till en sektion (`/#pris`), när besökaren kommer från en annan sida på sajten, vid reducerad rörelse och om sidan redan är nedscrollad. Scroll eller tangenttryck under introt visar allt direkt. Det spelas vid vanligt besök och vid omladdning.
1. **Meny**: fast, genomskinlig överst. Under 1024 px blir länkarna en meny bakom en knapp (Escape stänger, sidan bakom scrollar inte).
2. **Hero**: över hela skärmen. Början på en berättelse: rubriken "Dina kunder har *inte glömt* dig." stor till vänster (`text-hero`), på desktop mitt i höjd i linje med telefonen (sedan 2026-10-26, förut nere till vänster), en rad som säger vad tjänsten är ("Automatiska sms-påminnelser för behandlare, kliniker och salonger.", `texter.hero.kategori`) och en stor pil nedåt (`LasVidarePil.tsx`, sedan 2026-10-26 i stället för texten "Läs vidare ↓"). Pilen står i mitten längst ner på desktop och under texten på mobil. Den är mörk och fylls nerifrån med märkesfärgen (kaffebrun till kamel) i takt med scrollen, och är helt fylld när den nått drygt en tredjedel upp på skärmen. Fyllningen är en färgad yta bakom en mask av pilen som flyttas uppåt (bara transform). Pilen gungar lite, utom vid reducerad rörelse. "Läs vidare" är pilens namn för skärmläsare. Inga knappar ("Kom igång" finns i menyn och i mobilens knapprad). Bakgrunden (`yta-hero`) är ljus beige upptill och tonar över i sidans bakgrund nedtill, så att det inte blir någon skarv. Till höger (ovanför rubriken på mobil) en telefon med mörk låsskärm (`HeroScen.tsx`). **En gång** när sidan öppnas flyger tre gnistspår i loggans färger in i telefonen, gnistan blixtrar till med en liten skur och en ring, telefonen vibrerar och SMS-notisen ("Din verksamhet – Hej Anna! …") fälls ned med en studs. Ingen loop. Vid reducerad rörelse visas notisen direkt, utan spår.
3. **Problem** (`Problem.tsx`, ankare `#varfor`): berättelsens fortsättning, "De vill komma tillbaka. Sedan kommer vardagen emellan." Sedan en tidslinje över fyra veckor (vecka 1, 3, 6 och 10): kunden är nöjd och tänker boka, veckorna fylls med jobb, familj och vardag, "Boka ny tid" stryks över ("Skjuts upp") och är till slut "Bortglömd". Korten kommer in ett i taget när de scrollas fram. Fyra kolumner från 1024 px, två från 640 px, annars staplade. Bygger på kundcaset. Ersatte före/efter-scenerna (`ForeEfter.tsx`, i git-historiken) 2026-10-22.
4. **Så fungerar det**: tre steg som styrs av scrollen, numrerade "01–03" och åtskilda av tunna linjer (inga rutor). Desktop (`StegScroll.tsx`): innehållet fastnar under menyn, steget byts medan man scrollar, linjen ovanför det aktiva steget fylls från vänster och produktvyn tonar över. Klick eller Enter på ett steg scrollar dit. Mobil och surfplatta (`StegTidslinje.tsx`): stegen staplade, med en stegrad som fastnar under menyn och fylls i takt med scrollen.
4b. **Du kan göra allt själv. Eller låta Respark göra det.** (`SjalvMotRespark.tsx`, sedan 2026-12-01 även på startsidan, direkt efter stegen): samma sektion som på Varför oss. Två kort: "Utan Respark" (sex saker du gör själv varje månad) och "Med Respark" (ställ in det en gång, sedan sköter Respark resten). Texterna i `texter.jamforelse.sjalv`, så en ändring slår igenom på båda sidorna.
5. **Video**: syns bara när `video.url` är satt. Ingen platshållare.
6. **Kundcase** (omgjord 2026-10-26, testimonial- och case-sektion i sidans egna färger): centrerad rubrik "Så gick det för *våra kunder.*" på sidans ljusa bakgrund och ett vitt kort per kund, precis före priset. Det stora kortet visar tre saker: till vänster vem vi hjälpte och hur (loggan, "Osteopati i Borås", "Problemet" och "Det vi gjorde" i en kort mening var) och under det citatet med ett citattecken, porträttet och namn och roll i små piller. Till höger en sandfärgad panel "I siffror" med de stora siffrorna i kaffebrunt (36 bokningar inom 30 dagar efter att patienten fått ett SMS och 358 patienter som fick en uppföljning, mätt under 30 dagar, siffrorna uppdaterade 2026-10-28). På mobil i ordningen vem och hur → siffrorna → citatet. Fler kunder blir mindre vita kort under (två kolumner från 640 px, tre från 1024 px) med loggan, det första resultatet och citatet. Förebilder från Mobbin-samlingen Testimonial/Proof: Calendlys kundkort (stort resultat, citat med namn i piller, kort med logga, linje och stor siffra), Beside (litet bevis-kort) och Save.design (citattecken). Det mörkgröna bandet och rutorna per bokning (`Bokningsrutor.tsx`) togs bort 2026-10-26, eftersom grönt på stor yta lästes som Osteopaticentrums färg. Citatet är kortat 2026-10-24: första meningen ("Som terapeut är det viktigt …") är borttagen, resten står ordagrant. Det som saknas i ett case räknas upp i en platshållare på kortet.
7. **Pris**: ett rent, tvåspaltigt priskort i SaaS-stil (plan, pris och knapp till vänster, det som ingår till höger). Priset: 695 kr per månad exkl. moms, 100 sms ingår och upp till 25 oanvända sparas till nästa månad. Under priset: provperioden (när `pris.provperiodDagar` är satt, annars en platshållare) och "Ingen bindningstid – avsluta när du vill" (`pris.ingenBindningstid`). Knappen heter "Testa gratis i N dagar" när det finns en provperiod.
7b. **Vi som står bakom** (`Team.tsx`, ankare `#kontakt`): kort för Erik och Hai med ett stort porträtt i 4:5, halvkropp (till vänster från 640 px, hela bredden överst på mobil; annars en initial i samma format), roll, telefon (ring-länk) och mejl från `sajt.team`. Det som saknas räknas upp i en platshållare per person. Sedan 2026-12-01 står inga telefonnummer i `sajt.team`, så korten visar bara "Mejla", och "Ring oss" syns inte i mobilens knapprad, avslutningen, frågorna eller sidfoten. Sektionen och alla länkar dit ("Kontakt" i menyn och sidfoten) döljs om ingen har kontaktuppgifter och platshållare är av (`visaKontakt()` i `src/lib/lankar.ts`).
8. **Vanliga frågor**: rubriken överst och frågorna i stor typ över hela bredden (dragspel). Utkastsvar visas bara när platshållare är på. Raden "Mejla oss på …" visas bara när `kontaktEpost` är ifylld. Ordnade efter vad en ny kund undrar mest. Nya 2026-10-23: "Blir inte kunderna störda?", "Kan jag avsluta när jag vill?" och tre utkast som väntar på beslut eller granskning: "Behöver jag kunna något tekniskt?" (uppstartshjälpen), "Vad händer om en kund svarar på sms:et?" (produkten) och "Är det tillåtet att skicka påminnelser?" (juridisk granskning). Under rubriken står telefon och/eller mejl när de finns.
9. **Kom igång**: mörkt band över hela bredden med lika stor rubrik som heron, en tunn linje och sedan ingressen och en enda knapp, utan formulär. Under texten trygghetsraderna (provperiod, ingen bindningstid) och "Ring oss" när det finns ett nummer.
10. **Sidfot**: sandfärgad yta med slogan, länkkolumner och en rad med ©. Allra längst ner ligger loggan i full bredd, upp till 100rem, som en signatur. Den stora loggan är dekor (aria-hidden), eftersom namnet står i raden ovanför. Kontaktkolumnen visar telefon och mejl när de finns, och raden med © bolagets namn och organisationsnummer (`sajt.foretag`).
11. **Knappraden på mobil** (`MobilKnappar.tsx`, under 1024 px): "Kom igång" och "Ring oss" (när det finns ett nummer) längst ner. Syns när heron är förbi och försvinner när avslutningen kommer fram. Dold rad är `inert`.

## Designsystem

- **Färger** (i `sajt.farger`, blir CSS-variabler på `<html>`): bakgrund `#FAF8F5`, yta `#FFFFFF`, sand `#F2EDE7`, text `#292522`, sekundär text `#5E5650` (mörkare sedan 2026-10-23, 6,8:1 mot bakgrunden), accent (kamel) `#A98463`, mörk accent (kaffebrun) `#86603F` för text och knappar i accentfärg. Linjer, ljus accent och skuggor räknas fram ur dessa med `color-mix`, så det räcker att ändra konfigurationen. **Kontrollera kontrasten om en färg byts.** Uppmätt: vit text på knapp 5,6:1, accenttext på bakgrund 5,3:1 och på `accent-soft` 4,6:1. Den ljusa accentytan (`accent-soft`) är 18 % accent, annars försvinner den mot sand.
- **Orange finns bara i loggan.** Gränssnittets accent är beige-brun.
- **Rytm och djup (2026-10-23):** sektionerna växlar botten i stället för att alla är ljusa: hero (ljus beige) → tidslinjen på **sandband** (`bg-sand`, vita kort) → ljust (Så fungerar det, och kundcasen med vita kort; kundcasen var ett djupt skogsgrönt band till 2026-10-26) → priset på **sandband** → ljust → avslutningen mörk (`bg-ink`) → sidfoten sand.
- **Tre färgroller sedan 2026-10-23:** knapparna är nästan svarta (`bg-knapp`, textfärgen; var beige-bruna och smälte in). Beige-brunt är märkesfärgen i rubrikerna ("inte glömt", "Det handlar om förtroende.") och i små detaljer (ikoner, stegnummer, linjer). **Djup skogsgrön `#2F6B4F` (`sajt.farger.framgang`, `text-framgang`, `bg-framgang`, `bg-framgang-soft`, `text-framgang-ljus`) är den enda markeringsfärgen och betyder alltid "det blev bra"**: statusen "Bokat igen", bockarna för det som ingår och trygghetsraderna, "Klar" och de hittade kolumnerna i produktvyerna och "Nöjd efter besöket" i tidslinjen. Aldrig på knappar och aldrig som stor yta. Kontrast 5,9:1 mot bakgrunden.
- **Typsnitt:** Manrope för rubriker och Inter för brödtext, via `next/font`.
- **Skala:** `text-hero` (heron och avslutningen, max 6,25rem, begränsad även av skärmhöjden med `10.5svh`), `text-display` (max 3,5rem), `text-h2` (max 3,4rem sedan 2026-10-22, förut 2,5rem), `text-h3` och `text-lead` skalar flytande mellan mobil och desktop. De flesta sektioner har `py-16 sm:py-24`. **Målet är att varje sektion syns uppifrån och ned på en laptopskärm (1280×720).**
- **Editorial stil (gren `hero-editorial`):** stora rubriker, gärna med kort ingress nere till höger (`Sektionsrubrik delad`), tunna linjer (`border-line-strong`) och siffror ("01") i stället för rutor och brickor. Ingen text i två spalter bredvid varandra.
- **Djup utan nya färger:** beige ytor som mörknar svagt nedåt (`yta-beige`), ett fint korn (`korn`), beige kort mot off-white bakgrund och djupare skuggor (`shadow-djup`). Accenten används i små, solida doser: primärknappar, stegnumren och ordet "tillbaka" i heron. **Blanda inte accenten med vitt i stora ytor** – med en varmare accent blir det rosa. Mörkt används bara i avslutningen "Kom igång".
- **Former:** mjuka hörn (kort 24–32 px), knappar som piller och varma skuggor (`shadow-kort`, `shadow-lyft`, `shadow-telefon`).
- **Knappar:** beige-brun primärknapp ("Kom igång", hover `accent-djup`) och ljus sekundärknapp med kant ("Se hur det fungerar"). Inga andra knapptyper.

## Editorial omgörning (gren `hero-editorial`)

Gjord 2026-10-22 som ett test att jämföra mot `main`.

- **Heron** är ny (se Sidans uppbyggnad punkt 2). `HeroIllustration.tsx` och SMS-tråden i `Telefon.tsx` är borttagna. `Telefon` har fått läget `mork` (låsskärm). Taglinen är delad i två: heronas rubrik (`texter.hero.rubrik`) och nästa sektions rubrik (`texter.problem.rubrik`). Beskrivningen, som förut stod i heron, är nu `texter.problem.text`. Sektionen efter heron har ankaret `#varfor`.
- **Första versionen av grenen** (samma dag) hade en loopande hero med kundkort och SMS-tråd på mörkare beige yta. Den ersattes av den här. Koden finns i historiken om den behövs.
- **Ändrade sektioner:** Problem (delad rubrik), Så fungerar det (siffror och linjer, samma bakgrund som sidan i stället för vit), Kundcase (utan beige ruta), Vanliga frågor (rubrik överst), Kom igång (band över hela bredden). Pris, Video och Sidfot är oförändrade.
- **Placeringen i heron** styrs av CSS-variabeln `--telefon` (telefonens bredd) på `<section>` i `Hero.tsx`. Under lg räknas den ur skärmhöjden minus rubriken (`(100svh − 19rem) / 2,2`, högst 16rem på mobil och 18rem på surfplatta), så att hela telefonen ryms ovanför rubriken. På desktop är den `min(20rem, 38svh)`, telefonen står vertikalt centrerad i linje med innehållets högerkant (`right-8`, eftersom absolut placering räknas från behållarens padding-kant) och rubriken håller sig till vänster om den (`max-w: 100% − --telefon − 2rem`).
- **Telefonens text** har bara en minsta storlek (`max(…rem, …cqw)`), inget tak, så att den skalar med den stora telefonen.
- **Gnistspåren** ritas i en SVG till vänster om telefonen, mätt i telefonbredder (1 enhet = 1 % av `--telefon`, telefonen börjar vid x = 160, notisens ikon sitter vid (172, 64)). Därför slutar de alltid i notisen, hur stor telefonen än är, och inget mäts i DOM:en. Varje spår är en komet (`pathLength` + `pathOffset`) som **tonas ut helt på slutet**: ett streck med längd 0 och runda ändar ritar annars en prick kvar i båda ändarna.
- **Introt (kortare sedan 2026-10-23):** rubriken kommer efter knappt 2 sekunder och menyn efter knappt 3 (tiderna `INTRO_*` och `FLYG_S` i `HeroScen.tsx`).
- **Introt** styrs av `data-intro` på `<html>` (`vantar` → `visualisering` → `text` → `klar`). Ett litet inline-skript i `<head>` (`INTRO_SKRIPT` i `src/lib/intro.ts`, renderat i `layout.tsx`) sätter `vantar` innan något ritas, så att menyn och rubriken aldrig blinkar till. `next/script` med `beforeInteractive` duger inte: i App Router körs inline-skript först när Nexts JavaScript har laddats. `<html>` har därför `suppressHydrationWarning`. `HeroScen` mäter telefonen, sätter `--intro-x/--intro-y` (avståndet till skärmens mitt) och driver tillstånden i takt med animationen. CSS:en (avsnittet INTRO i `globals.css`) döljer och visar med klasserna `intro-telefon`, `intro-ord` (`--i` = ordets nummer) och `intro-sist`. Tillståndet går aldrig bakåt (`satIntro`). Som skydd sätter skriptet `klar` efter 6 sekunder. Utan attributet syns allt direkt.
- **Understrykningen** under "inte glömt" avslöjas med `clip-path` i stället för streckmönster. `pathLength` + `stroke-dasharray` stämmer inte när SVG:n är utsträckt med `non-scaling-stroke`, och då syntes en bit av linjen innan den ritats.
- **Orange i heron:** gnistspåren och låsskärmens sken använder loggans färger, eftersom det är gnistan som flyger. Gränssnittets accent är fortfarande beige-brun.
- **Kortare väg till erbjudandet (2026-10-26, efter extern granskning):** tre inledande delar sa nästan samma sak. "Och du hinner inte påminna dem" (`Vardag.tsx`) är borttagen; ägarens sida och luckan står i raden under tidslinjens rubrik ("Och du hinner inte påminna alla. Bokningssystemet påminner bara om tider som redan är bokade."). "Så fungerar det" kommer direkt efter tidslinjen, med fördelen under rubriken ("Lätt att komma igång. Sedan blir uppföljningen gjord, utan att du behöver komma ihåg den."), och kundcaset (beviset) ligger precis före priset. 2026-10-28 togs även berättelsen bort ("Vi har sett det här förut.", `Berattelse.tsx`, med Mattias riktiga sms i en telefon, `KundSms.tsx`), eftersom kundcaset berättar samma sak ("Problemet" och "Det vi gjorde"). Koden finns i git-historiken. Ordningen nu: Hero → Problem → Så fungerar det → Kundcase → Pris → Team → Frågor → Kom igång.
- **Problempitch, inte produktpitch (2026-10-23):** sidan målar först upp besökarens problem och berättar sedan varför Respark finns. Ordningen var då: Hero → Problem (kundens tidslinje, "De vill komma tillbaka. Men de glömmer att boka.") → **Vardag** (`Vardag.tsx`, "Och du hinner inte påminna dem.": en arbetsdag där "Skriva till gamla kunder" stryks och blir "Blev inte av") → Kundcase ("Så gick det för våra kunder.", ett kort per kund) → **Så fungerar det** (stegen, med raden "Ditt bokningssystem påminner om tider som redan är bokade. Respark påminner dem som inte har bokat." under rubriken; steg 2 nämner både "några dagar efter besöket" och "när det har gått länge") → Pris → Team → Frågor → Kom igång. `Losning.tsx` är borttagen (jämförelsen med bokningssystemet är raden under "Så fungerar det"). Sektionen "Det här gör Respark åt dig" (`VadViGor.tsx`) byggdes och togs bort samma dag: den upprepade tidslinjen (samma form), berättelsen och stegen.
- **ELI5 (2026-10-23):** all text skrivs så att en femåring förstår (regeln står i `CLAUDE.md` och överst i `texter.ts`). Omskrivet: kategoriraden i heron ("Respark skickar ett sms till kunder som inte har varit hos dig på ett tag."), tidslinjens rubrik ("De vill komma tillbaka. Men de glömmer att boka."), poängerna ("När du vill", "Med dina ord", "Ingen glöms bort"), stegen ("Så fungerar det.", "Lägg in dina kunder", "Välj när sms:en ska gå ut"), kundcasets rubrik ("Så gick det för Osteopaticentrum."), det som ingår och frågorna ("Vanliga frågor.", "Passar det mig?", "Får jag skicka sms till mina kunder?"). "sms" skrivs med gemener. Produktvyerna (`StegVyer.tsx`) fick vardagsord 2026-11-11, se nedan.
- **Räknaren "Räkna själv"** i priskortet togs bort 2026-10-24.
- **Mindre text (2026-10-23):** borttagna ingresser i Problem (tidslinjen visar det), Vad Respark gör (tidpunkterna står i första poängen) och Pris, raden under planens namn och "Ett pris, inga tillval att jämföra", jämförelsens fotnot, sidfotens beskrivning och frågorna "Kan jag skicka egna utskick?" och "Hur vet jag vilka som kommer tillbaka?" (priset och stegen svarar). Stegtexterna, kundcasets mening och listan över vad som ingår (fem rader) är kortade, och kundcasets mätperiod står en gång.
- **Efter heron (2026-10-22, utifrån kundcaset från Osteopaticentrum):** tidslinjen (Problem), den nya sektionen Vad Respark gör (Losning) och ett ifyllt kundcase. Steg 2 i Så fungerar det nämner nu både uppföljning några dagar efter besöket och påminnelse efter tre månader. Exempelkunderna (`texter.exempel.kunder`) är borttagna med före/efter-scenerna.
- **Verifierat:** se Verifierat nedan.

## 3D och rörelse (gren `respark-3d`)

Gjord 2026-11-10 som ett test: samma sida, samma texter och färger, men med
djup och mer liv. Allt är byggt med det som redan fanns (Motion och CSS-3D),
inga nya bibliotek. Bara `transform` och `opacity` animeras.

- **Telefonen i heron** (`HeroScen.tsx`) står i en scen med perspektiv (i telefonbredder, `calc(var(--telefon) * 5)`). Den har en vilovinkel (ovankanten lite bakåt, skärmen vriden mot rubriken: `VILA_X`, `VILA_Y`), lutar några grader åt muspekaren över hela heron (`useLutning.ts`, bara med mus, via en fjäder) och svävar sakta upp och ned (`SVAV_S`). En mjuk skugga på "golvet" krymper när den svävar uppåt (bara från lg). Under introt står telefonen rakt framifrån och vrider sig till vilovinkeln när den glider till sin plats – oavsett om introt går vidare av sig självt, av en scroll eller av skyddstimern (en `MutationObserver` på `data-intro`).
- **Telefonens tjocklek** (`Telefon.tsx`): tre mörka kopior av ramen ligger en bit bakom (`translateZ`, i andelar av `--telefon`) och syns som kanten när telefonen lutar. Sidoknappar sticker ut i kanten. Står telefonen platt syns inget av det.
- **Kundkortet** i heron (`Kundkort` i `HeroScen.tsx`): Annas kort svävar framför telefonen (z 70) nere till vänster och byter status i takt med berättelsen: "Inte bokat på ett tag" när gnistorna flyger → "Sms skickat" när notisen kommer → "Bokat igen", och då tänds loggans gnista i kortets hörn. Statuschippen (`Statuschip` i `Delar.tsx`) och texterna (`texter.exempel.status`, `texter.exempel.kund`) fanns redan. Vid reducerad rörelse visas "Bokat igen" direkt.
- **Tidslinjens kort** (`Problem.tsx`) reser sig i 3D från underkanten, ett i taget, när de kommer fram. Innehållet i korten är oförändrat.
- **Så fungerar det** (`Stegscen.tsx`, `Svavare.tsx`): appfönstret står snett på den beige ytan, som står still och ger perspektivet (`Stegpanel`). På desktop vrider sig fönstret sakta genom hela den fasta scrollen (`useScrollLutning`) och vänds runt i 3D när steget byts. Framför det svävar stegets saker på olika djup, utan text: kundlistan som svävar in (steg 1), två sms-bubblor som svävar ut (steg 2) och en kalender med grön bock samt gnistan (steg 3). De ligger i fönstrets marginal, så att inget täcker "Exempelvy", knappar, kundernas initialer eller text. Under md (768 px) visas de svävande sakerna inte – där är ytan bredvid fönstret för smal – men fönstret vrids medan steget passerar skärmen. De svävande sakerna startar när hela scenen syns, inte var och en för sig: en sak utanför ytans kant räknas annars aldrig som synlig.
- **Boka ett uppstartsmöte (2026-11-11)** (`src/komponenter/Bokning.tsx`, länken i `src/lib/bokning.ts` med tester): samma upplägg som "Boka samtal" på khyte.se. Knappen "Boka uppstartsmöte" öppnar en panel som glider in från höger (hela skärmen på mobil) med Calendlys kalender. Mötet styrs av `sajt.uppstartsmote` (`url`, `minuter`; just nu samma Calendly-möte som på khyte.se, 30 min). `url: null` döljer alla bokningsknappar. Knappen finns i priskortet (som stor knapp så länge registreringslänken saknas, annars som andra knapp), i avslutningen (`kontur`, ny knappvariant för mörka ytor), under teamkorten med raden "Hellre ses? Boka en tid, så går vi igenom allt tillsammans.", i menyn som "Boka möte" bredvid "Kom igång" (bara en kalenderikon mellan lg och xl, där texten inte får plats), i mobilmenyn under "Kom igång" (menyn stängs först, och fokus går sedan tillbaka till menyknappen) och i mobilens knapprad, där "Ring oss" då blir en rund telefonikon så att tre knappar ryms även på 360 px. Knappen är en vanlig länk till kalendern, så den fungerar utan JavaScript och med Cmd/Ctrl-klick (ny flik). Calendlys skript laddas först när panelen öppnas. Laddar kalendern inte inom 10 sekunder visas en knapp som öppnar den i en ny flik, och den länken finns alltid längst ner i panelen. Medan panelen är öppen är resten av sidan `inert` (en `display: contents`-behållare i `BokningProvider`, layout.tsx) och scrollar inte. Escape, bakgrunden och krysset stänger, och fokus går till krysset och sedan tillbaka till knappen. Länken får Resparks färger som Calendly-parametrar (gäller bara på Calendlys betalda planer) och ingen egen cookie-ruta. Calendly loggar själv `requestStorageAccess: Permission denied` i konsolen – det kommer från deras ruta och påverkar inget.
- **Produktbilderna med vardagsord (2026-11-11)** (`StegVyer.tsx`): färre och större saker, så att de går att läsa för en 50+-besökare (texten minst 0,82rem, rubriken i fönstret 0,95rem, större initialer med `Avatar stor`). Inga produktord. Steg 1 "Dina kunder": "Listan från ditt bokningssystem" fylls och blir "Klar", och tre kunder med "Senast här i …". Steg 2 "När ska sms:et gå ut?": två val, "Några dagar efter besöket" och "När det har gått 3 månader", som slås på ett i taget, och "Sms:en går ut av sig själva". Steg 3 "Bokade igen": "De här bokade efter sms:et" och samma tre kunder med "Bokade …" och en grön bock. Stegen 1 och 3 speglar varandra. Borta: "Importera kunder", "kundlista.csv", "Hittade kolumner", knappen, "Automatisk uppföljning", rullistan, "SMS 1/2", "Utskick", "Skickat 12 mars", "2 dagar efter SMS" och "Bokningarna matchas …". Texterna ligger i `texter.saFungerarDet.vyer` och kunderna i `texter.exempel.kunder`. `Vaxel` och `Bildknapp` i `Delar.tsx` är borttagna (användes bara här). Av/på-knapparna animeras bara med transform och opacity (den bruna ytan tonas fram, knoppen glider). Orden ska stämmas av mot produkten.
- **Kundcasets siffror** räknas upp från noll när de kommer fram (`Raknare.tsx`, logiken i `src/lib/raknare.ts` med tester). Servern skriver ut det riktiga talet, skärmläsare får värdet en gång, och syns talet redan när sidan laddas står det kvar. Värden som inte är ett heltal visas som de är.
- **Gnistan i avslutningen** (`Gnista3D.tsx`): loggans gnista med tjocklek (nio kopior bakom varandra, de bakre mörkare) vaggar sakta och svävar till höger om rubrikens nedre rader. Från md. Orange finns fortfarande bara i loggan.
- **Intoningarna** (`Avsloja.tsx`, används av kundcaset, priset, teamet och mobilens steg) lutar bakåt från underkanten och reser sig när de kommer in.
- **Batteri:** allt som loopar (telefonen och skuggan, de svävande sakerna, gnistan) går bara medan det syns och står still annars.
- **Reducerad rörelse:** inget intro, ingen lutning efter musen, inget svävande och ingen vändning. Telefonen står i vilovinkeln och allt visar slutläget.
- **Fallgropar:** `opacity` under 1, `overflow: hidden` och `filter` plattar till 3D för elementets barn – därför tonar fönstret själv och inte behållaren runt det, och de svävande sakerna ligger bredvid fönstret. Perspektivet måste ligga på närmaste förälder till det som vrids (eller hela vägen med `transform-3d`). Motion skriver över `transform` på elementet den animerar, så djup och skalning ligger på egna element.

## Sidan "Varför oss" (i `main` och live sedan 2026-11-18)

En egen sida på `/varfor-oss` ("Varför oss" i menyn; hette "Jämförelse" och
låg på `/jamforelse` till 2026-11-17).
Indexeras inte (`robots: noindex`). Komponenterna ligger kvar i
`src/komponenter/jamforelse/` och texterna i `texter.jamforelse`.

- **Ordning:** första skärmen → **Kunderna glider iväg. Kalendern fylls igen.** (`KunderOchKalender.tsx`) → **Du kan göra allt själv. Eller låta Respark göra det.** (`SjalvMotRespark.tsx`) → **Frågor om skillnaden** (`FragorJamforelse.tsx`) → samma avslutning, sidfot och mobilknappar som startsidan.
- **Första skärmen:** "Ditt bokningssystem påminner om bokade tider." (grå) "Respark får kunden att boka igen." (brun), "Respark fungerar med det system du redan har. Inget att byta.", knapparna "Se hur det fungerar" (till kalenderscenen) och "Boka uppstartsmöte". Till höger **banan** (`Navet.tsx`): bara Resparks 3D-gnista i mitten och bokningssystemens namn i text plus "Din kundlista" som glider runt på en lutad ellips, med prickar som går in till kärnan. Platserna räknas per bildruta (`useAnimationFrame`) och sätts som transform/opacity. Systemen i `sajt.jamforelse.system`. Under bilden: "Du tar ut en kundlista ur ditt bokningssystem och lägger in den i Respark. Det kan alla bokningssystem." och "Exempel på bokningssystem. Respark har inget samarbete med företagen." **Ärlighet (2026-11-18):** sidan säger inte att bokningar kommer in av sig själva via kopplingar, och inte att sms:en slutar när kunden bokat – inget av det är bekräftat. Loggor provades och togs bort (kräver tillstånd).
- **Kundlistan och kalendern:** scrollstyrd scen (200vh). Kunderna bleknar, får "Sms skickat", tre av fem bokar igen och landar som gröna tider i veckan i 3D.
- **Själv eller med Respark:** jämför jobbet, inte funktioner. "Utan Respark – Du gör allt själv. Varje månad." (sex tomma rutor) mot "Med Respark – Du ställer in det en gång." (en svart rad och fem gröna bockar). Inget påstås om vad andra system kan.
- **Borttaget 2026-11-17 (finns i git-historiken):** telefonscenen, "Två sms som gör två olika jobb", tidslinjen ("Alla bokar inte …" och sedan "Ett sms kommer ofta i fel stund."), forskningen om påminnelser, funktionstabellen med "Varierar", "Det här gör Respark åt dig", "Dina gamla kunder har inte försvunnit" (659 av 900) och rutorna "Vilken dag fungerade bäst?". 2026-11-18 även "Så gick det för Osteopaticentrum" (`SaGickDet.tsx`) – kundcaset finns kvar på startsidan. Sedan 2026-12-01 ligger "Du kan göra allt själv …" även på startsidan (punkt 4b ovan).
- **Verifierat:** `npm test`, `npm run lint`, `npm run build`, skärmbilder i 390 och 1440 px.
- **Live sedan 2026-11-18** (indexeras inte). Lägg bara till påståenden om automatiska kopplingar eller att sms:en slutar när kunden har bokat när de är bekräftade. Bestäm vid lansering om sidan ska indexeras och läggas i `sitemap.ts`.

## Gröna detaljer (live sedan 2026-11-18)

Mer färg utan att något tar över: en ny detaljfärg `detalj` i
`sajt.farger` (CSS-variabeln `--farg-detalj`, Tailwind `text-detalj` /
`bg-detalj`), satt till samma skogsgröna som `framgang`. Används bara i små
detaljer, aldrig på hela sektioner: understrykningen under "inte glömt" i
heron, stegens siffror och linjen som fylls i "Så fungerar det" (desktop och
mobil), kundcasets siffror (36 och 358), telefon- och mejlikonerna i teamet,
och på sidan Varför oss linjen över berättelsens tre delar och siffrorna i
kundcaset. Rubrikernas bruna och
knapparnas svarta är orörda, och orange finns bara i gnistan. Sätt
`detalj: "#86603F"` (accentMork) i `sajt.ts` för att se hur det var innan.
Obs: efter ändringar i `globals.css` kan dev-servern behöva startas om.

## Loggan går till heron (live sedan 2026-11-18)

Loggan i menyn och länkarna till startsidan på juridiksidorna använder
`StartsidaLank` (`src/komponenter/ui/StartsidaLank.tsx`). Förut hamnade man
längst ner på startsidan när man kom från en annan sida (Next.js scrollade
till fel element, troligen bokningspanelens `display: contents`-behållare),
och på startsidan hände ingenting om man redan hade scrollat ner. Nu: på
startsidan scrollar den upp till toppen; från en annan sida navigerar den
med `scroll={false}` och ställer startsidan högst upp när den har monterats.
Testat från startsidan, Varför oss, villkoren och integritetspolicyn i 1440
och 390 px.

## Logga in (2026-12-02)

Produkten ligger på `https://app.respark.se` sedan 2026-12-02. `lankar.loggaIn` i
`src/konfig/sajt.ts` pekar dit (`https://app.respark.se/login`), så "Logga in"
syns i menyraden på datorn (från 1024 px) och i menyn på mobilen. Länken har
`whitespace-nowrap`, annars bröts den på två rader när menyn var trång.
Kontrollerat i 1024, 1100, 1180, 1280, 1440 och 390 px: en rad, inget som
sticker ut åt sidan.

## Så styr du sidan

Allt nedan görs i `src/konfig/sajt.ts`.

- **Produktnamn:** `produktnamn`. Slår igenom i texter, metadata och delningsbild. Loggan är en bild och byts separat (se Var saker finns).
- **Pris:** `pris.visning`:
  - `"dold"` (nu): inga belopp, bara "Pris kommer snart".
  - `"preliminar"`: beloppen visas med etiketten "Preliminärt pris", för intern granskning.
  - `"bekraftad"`: slutgiltigt. Knappen går till `lankar.betalning` om den är satt, annars till registreringen.
  - Belopp, period, moms, antal SMS och påfyllningspris ligger bredvid. Belopp och antal SMS är 0 tills de är beslutade. Påfyllningen visas bara när den inte är `null`.
- **Förbund:** lägg till i `partners` och dela länken `domän/?partner=slug`. Sidan visar då "Särskilt erbjudande för medlemmar i …" i heron och medlemspriset (ordinarie pris minus `rabattProcent`) i priskortet. Sätt `aktiv: true` först när samarbetet är bekräftat. Ingen rabattkod fungerar automatiskt, eftersom det inte finns något rabattsystem än. Lägg därför förbundets rabatt i en egen betallänk (`betalningslank`).
- **Kontakt och team:** `team` (namn, roll, bild, telefon, mejl per person), `kontaktTelefon` (numret för "Ring oss"; annars det första i teamet), `kontaktEpost` och `foretag` (namn och org.nr i sidfoten). Bilder läggs i `public/team/`, beskurna till 4:5 (t.ex. 960 × 1200) med ansiktet i mitten.
- **Priset:** `pris.ordinarie` (695), `period`, `momstext` ("exkl. moms"), `inkluderadeSms` (100) och `sparadeSms` (25: så många oanvända sms följer högst med till nästa period; 0 = raden visas inte). Antalet och sparandet syns i priskortet och i frågan om vad som händer när sms:en tar slut.
- **Löften som sänker tröskeln:** `pris.ingenBindningstid` (true), `pris.provperiodDagar` (null tills bestämd) och `uppstartshjalp` (null tills bestämd; texten står då under rubriken i Så fungerar det och i frågorna).
- **Kom igång:** `lankar.komIgang` är registreringslänken i produkten (i dag `null`). Utan länk leder menyn, heron och avslutningen till prisdelen, och priskortet visar en platshållare i stället för en knapp.
- **Betalning (Stripe):** enklast är en Stripe Payment Link i `lankar.betalning` (och per förbund i `betalningslank`, gärna med rabattkod). Ingen backend behövs. Den används bara när priset är `"bekraftad"`.
- **Kundcase:** `kundcase` är en lista, ett case per kund i den ordning de visas (det första blir stort). Varje case har `kund`, `verksamhet` (t.ex. "Osteopati i Borås"), `problem` och `losning` (hur vi hjälpte dem, en kort och sann mening var), `logotyp` (med bredd och höjd), `citat` (med `bild`) och `resultat`. En ny kund läggs till som ett nytt case i listan. Tom lista döljer sektionen. Fyll bara i godkänt och verifierat material, och ändra aldrig orden i ett citat.
- **Video:** `video.url` tar en YouTube-, Vimeo- eller mp4-länk.
- **Flaggor:** `visaPlatshallare` (sätt `false` före lansering) och `indexera` (sätt `true` vid lansering).

Det finns ingen intresseanmälan. "Kom igång" leder till registreringen, som på
vanliga SaaS-sidor, och sidan behöver inga miljövariabler.

## Verifierat

**Säkerhetsuppdatering 2026-11-19 (gren `sakerhet-next`):** Next.js och
eslint-config-next 16.4.2 → 16.4.6 (exakt version). Rättar två kända
cacheläckor (GHSA-mfr8-8qww-v76h, GHSA-vc7v-qv4w-wrv8) och tar bort
säkerhetsstoppet i `npm run build`. `npm audit --omit=dev`: 0 sårbarheter.
Kvar: en måttlig varning i lintverktyget (minimatch via typescript-eslint,
som `package.json` låser till 8.71.2 under `overrides`). Den följer aldrig med
till sidan. Rättningen (typescript-eslint 8.73.0) kom 2026-11-16 – höj
låsningen när den har funnits ett par veckor. Verifierat: tester, lint, `tsc`,
bygget, och produktionsläget i 1440 och 390 px (startsidan och Varför oss
lika höga som live, inga konsolfel, ingen sidledsscroll).

- `npm test` (förbund och medlemspris), `npm run lint`, `tsc` och `npm run build` utan fel. Allt förrenderas statiskt, även favicon, hemskärmsikon och delningsbild.
- axe-core: 0 fel i desktop och mobil.
- Klicktest i Chrome (Playwright): menylänkar, mobilmenyn (öppna, länk, Escape, scrollspärr), stegen (klick och Enter scrollar till rätt steg, `aria-current` följer med), frågorna, reducerad rörelse (scenerna står stilla i slutläget) och "Hoppa till innehållet" som första tabbstopp.
- Förbundslänken (`?partner=demo`, okänd slug) och prislägena `"dold"` och `"preliminar"` provade i dev.
- Skärmbilder i 390, 1280 och 1440 px utan sidledsscroll eller konsolfel. Sektionshöjderna är uppmätta i 1440×900, 1280×720 och 390×844.

**Verifierat 2026-10-22 (gren `hero-editorial`):** `npm test` (8 gröna), `npm run lint`, `tsc` och `npm run build` utan fel. axe-core: 0 fel i desktop, mobil och desktop med reducerad rörelse. Heron fotad i 1440×900, 1280×720, 1024×768, 820×1180, 390×844 och 360×740 utan sidledsscroll eller konsolfel. Animationen är fotad i sju lägen på desktop och mobil, och övergången hero → nästa sektion i båda. Introt är fotat i åtta lägen (desktop och mobil) utan konsolfel. När det spelas och när det hoppas över (vanligt besök, omladdning, `/#pris` i ny flik, scroll under introt, navigering från `/villkor`, reducerad rörelse) är provat i Playwright. Inline-skriptet ligger i `<head>` i produktionsbygget. 2026-10-23, efter konverteringsförbättringarna: `npm test` (11 gröna, nya tester för `telefonHref`), lint och bygget gröna, axe 0 fel (desktop, mobil, reducerad rörelse), ingen sidledsscroll i 360–1440 px. Mobilens knapprad är dold i heron, synlig mitt på sidan och dold vid avslutningen. Efter tidslinjen, Vad Respark gör och kundcaset (samma dag): `npm test`, lint och bygget gröna, axe 0 fel, ingen sidledsscroll och inga konsolfel i 360, 390, 820, 1024, 1280 och 1440 px. Hela sidan fotad i 1440 och 390 px. Hela sidan är fotad i 1440 och 390 px.

**Verifierat 2026-10-24 (ny logga):** `npm test` (11 gröna), `npm run lint` (0 fel) och `npm run build` utan fel. Menyn, sidfoten, delningsbilden, hemskärmsikonen och favicon visar den nya loggan. Uppmätt i 390×844 och 1440×900 (Chrome, riktig skärmstorlek): ingen sidledsscroll, menyloggan 157×30 px och 189×36 px, sidfotens logga ryms inom sidomarginalerna. Obs: Chrome utan fönster (`--headless --window-size=390,…`) på Windows lägger ut sidan bredare än 390 px. Använd riktig skärmemulering för mobilbilder.

**Verifierat 2026-10-24 (Berättelse speglad, kortare citat, knappraden i kundcaset borttagen):** `npm test` (11 gröna), `npm run lint` (0 fel) och bygget utan fel. Fotat i 1440×900 och 390×844 (Playwright): telefonen till vänster och texten till höger på desktop, texten först på mobil, kundcaset slutar med citatet. Ingen sidledsscroll och inga konsolfel.

**Verifierat 2026-10-25 (kundcase som kort):** `npm test` (11 gröna), `npm run lint` (0 fel) och `tsc` utan fel. Fotat i 1440×900 och 390×844 (Playwright) med ett case och med tre (två tillfälliga låtsaskunder), utan sidledsscroll eller konsolfel. `npm run build` är inte körd den här gången, eftersom en annan server använde bygget.

**Verifierat 2026-10-26 (hero mitt i höjd, pil i stället för "Läs vidare"):** `npm test` (11 gröna), `npm run lint` (0 fel) och `tsc` utan fel. Fotat i 1440×900, 1280×720 och 390×844 (Playwright), före och efter en bit scroll: pilen fylls som tänkt, ingen sidledsscroll och inga konsolfel. `npm run build` inte körd (en annan server använde bygget).

**Verifierat 2026-10-26 (kundcasen i sidans egna färger):** `npm test` (11 gröna), `npm run lint` (0 fel) och `tsc` utan fel. Fotat i 1440×900 och 390×844 (Playwright) med ett case och med tre (två tillfälliga låtsaskunder som sedan togs bort), utan sidledsscroll eller konsolfel. `npm run build` inte körd (en annan server använde bygget).

**Verifierat 2026-10-28 ("Vi har sett det här förut" borttagen, ihop med den kortare vägen och de nya siffrorna):** `npm test` (11 gröna), `npm run lint` (0 fel) och `npm run build` utan fel. Fotat i 1440×900 och 390×844 (Playwright): ordningen Problem → Så fungerar det → Kundcase → Pris, kundcasen på ljus bakgrund före prisets sandband, siffrorna 36 och 358. Ingen sidledsscroll och inga konsolfel.

**Verifierat 2026-11-10 (3D och rörelse, gren `respark-3d`):** `npm test` (17 gröna, nya tester för räknaren), `npm run lint` (0 fel), `tsc` och `npm run build` utan fel. axe-core: 0 fel i desktop, mobil och desktop med reducerad rörelse. Fotat i 1440×900, 1280×800, 1024×768, 768×1024 och 390×844 (Playwright, Chromium): introt i två lägen, heron med och utan mus, alla tre stegen på desktop, surfplatta och mobil, tidslinjen mitt i animationen, kundcaset (räknaren uppmätt: 0 → 23 → 33 → 36 och 0 → 224 → 331 → 358) och avslutningen. Heron, stegen och avslutningen också fotade i WebKit (Safaris motor). Ingen sidledsscroll och inga konsolfel.

**Verifierat 2026-11-11 (produktbilderna med vardagsord):** `npm test` (17 gröna), `npm run lint`, `tsc` och `npm run build` utan fel. axe-core: 0 fel i desktop, mobil och reducerad rörelse. Alla tre stegen fotade i 1440×900, 820×1180, 768×1024, 660×900 och 390×844 (Playwright): inget svävande täcker text, initialer eller knappar, ingen sidledsscroll.

**Verifierat 2026-11-11 (boka uppstartsmöte):** `npm test` (20 gröna, nya tester för kalenderlänken), `npm run lint`, `tsc` och `npm run build` utan fel. axe-core: 0 fel i desktop, mobil och reducerad rörelse. Provat i Playwright i 1440×900 och 390×844: knappen öppnar panelen, Calendlys kalender laddas med rätt länk, sidan bakom är inert och scrollar inte, fokus står på krysset, Escape stänger och fokus går tillbaka till knappen. Priskortet, avslutningen (staplade knappar på mobil) och teamet fotade. Ingen sidledsscroll.

**Verifierat 2026-11-11 (bokningen i menyn och knappraden):** tester, lint, `tsc`, bygget och axe (0 fel) gröna. Menyn fotad i 1024, 1280 och 1440 px, knappraden i 390 och 360 px (ryms utan sidledsscroll). Bokning via mobilmenyn provad: menyn stängs, panelen öppnas, Escape stänger och fokus går till menyknappen.

**Inte testat:** riktig iPhone/Android, Safari på riktigt (bara WebKit i Playwright) och Firefox (särskilt sticky, scrollstyrningen och 3D-scenerna) Publiceringen på Vercel fungerar (kontrollerat 2026-11-19: startsidan och Varför oss svarar och visar senaste versionen).

### Testlista för riktig iPhone och Android (2026-11-19)

Testa i Safari på iPhone och Chrome på Android. Skriv ner modell och vad som händer.

**Startsidan**
1. Heron: syns telefonen och kundkortet hela, och hoppar inget när sidan laddas?
2. "Så fungerar det": byts korten mjukt när man scrollar, utan att sidan fastnar eller hoppar?
3. Kundcaset: räknas siffrorna upp?
4. Priskortet: läsbart och rätt?
5. Vanliga frågor: öppnas och stängs svaren?
6. Mobilmenyn: öppnas och stängs den, och går "Boka möte" till Calendly?
7. Loggan: scrolla ner och tryck på den – kommer man till toppen?
8. Knapparna längst ner: skymmer de något?

**Varför oss**
9. Banan: snurrar namnen runt gnistan jämnt?
10. Kalendern: bleknar kunderna och dyker de upp som gröna tider när man scrollar?
11. Loggan: kommer man högst upp på startsidan?

**Överallt**
12. Går det att scrolla åt sidan? Det ska inte gå.
13. Liggande telefon: ser sidan okej ut?
14. Är text eller knappar för små, eller hamnar de under notchen?

Resultat: inte testat än.

## Före publicering

- [ ] Slutligt produktnamn och varumärkeskontroll
- [x] Riktig logotyp (gnista + svart ord, spårad från `public/logos/respark-logga-svart.png` 2026-10-24). Byt gärna till formgivarens original-SVG om den finns.
- [ ] Domän i `doman`
- [x] Pris (2026-10-24): 695 kr per månad exkl. moms, `pris.visning: "bekraftad"`
- [x] Sms som ingår: 100 per månad, och upp till 25 oanvända följer med till nästa månad (`pris.sparadeSms`)
- [ ] Pris för fler sms (`pris.pafyllningPerSms`, verifiera operatörens kostnad och hur sms-delar räknas)
- [ ] Stripe: Payment Link i `lankar.betalning`
- [ ] Riktig kontaktadress i `kontaktEpost`
- [x] Teamet: roll, porträtt (`public/team/`) och telefon för Erik och Hai i `team`
- [ ] Bolagets namn och organisationsnummer i `foretag`
- [ ] Provperiod beslutad → `pris.provperiodDagar`
- [ ] Uppstartshjälp beslutad → `uppstartshjalp` (t.ex. "Vi lägger in kundlistan åt dig.")
- [ ] Svaren på utkastfrågorna: vad som händer när en kund svarar på sms:et, och den juridiskt granskade texten om att det är tillåtet
- [x] Kundcaset ifyllt 2026-10-22: citat, bild, logga, resultat och SMS
- [ ] Integritetspolicy och villkor skrivna (och gärna juridiskt granskade), personuppgiftsbiträdesavtal för kundernas data, svaret i FAQ om personuppgifter omskrivet
- [ ] Avregistrering från SMS (t.ex. svara STOPP) finns i produkten. Lägg då till raden i exempel-SMS:en
- [ ] Illustrationerna stämmer med produkten (uppföljningssteg, bokningsuppföljning)
- [ ] Eget Calendly-möte för Respark i `uppstartsmote.url` (i dag samma möte som på khyte.se, så bekräftelsen nämner inte Respark), och Calendly nämnt i integritetspolicyn (står i utkastet)
- [ ] **Registreringslänken i `lankar.komIgang`**. Utan den finns ingen knapp i priskortet, och "Kom igång" leder bara till priset.
- [ ] `visaPlatshallare: false` och `indexera: true`
- [ ] Testa på riktig iPhone och Android

## Medvetna val och kända begränsningar

- **Dev-servern kan fastna på gammal CSS** när globals.css ändras (Turbopack-cache). Nya klasser saknas då, och sidan ser halvt uppdaterad ut. Starta om `npm run dev`. Hjälper inte det, kör `rm -rf .next/dev` först. Produktionsbygget påverkas inte.
- **Ärlighet först:** inga påhittade kunder, citat eller resultat. Alla produktbilder är märkta "Exempelvy" med påhittade namn. Illustrationerna visar **inga resultatsiffror** (antal SMS, antal bokningar, procent eller stigande kurvor), eftersom sådana läses som en utlovad träffsäkerhet även i en exempelvy. Resultat visas som vilka som bokade efter ett utskick. Texten säger "bokningar efter utskick", aldrig att ett SMS orsakade en bokning. Ingen garanti om bokningar per SMS.
- **Förbund läses i webbläsaren:** sidan är statisk, så förbundets namn dyker upp direkt efter laddning (en kort blinkning). Det håller sidan snabb.
- **Tailwind-klasser krockar:** det finns ingen tailwind-merge. Skicka därför aldrig `hidden`/`flex` eller `max-w-*` som `className` till en komponent som redan sätter dem. Slå in i en `div`, eller använd `Behallare`s `bredd`.
- **Animera aldrig höjd eller bredd:** använd transform (`scaleX`/`scaleY`). Höjdanimationer flyttar layouten, och då avbryter webbläsaren besökarens mjuka scroll (scroll-ankring).
- **Serverkomponenter kan inte läsa listor eller konstanter från "use client"-filer.** Därför används `STEGVYER` bara i klientkomponenterna `StegScroll` och `StegTidslinje`.
- **Scrollstyrda steg (desktop):** `SCROLL_PER_STEG_VH` (60 sedan 2026-11-12, förut 38) i `StegScroll.tsx` styr hur långt man scrollar per steg. Lägre värde betyder snabbare byten. Med 38 hann man inte läsa korten om man bläddrade snabbt; mycket högre än 60 känns som att sidan har fastnat. Spåret är skärmhöjden plus antal steg × 60vh, och innehållet fastnar vid `top-24`. Ändras det, ändra också `STICKY_TOPP_PX` (96). All text syns hela tiden och bara bakgrund och färg byts, så ingen höjd ändras medan man scrollar.
- **Kundcasen (2026-11-12):** `matning` (en mening under siffrorna om hur de räknades), `video` (en riktig kundvideo i det stora kortet, YouTube/Vimeo utan spårning eller mp4; `staende: true` för video filmad på höjden) och valfria `problem`/`losning`, så att en kort kundröst (namn, verksamhet, citat) räcker. Finns bara ett case står kundens namn i rubriken i stället för "våra kunder". Videospelaren är gemensam med förklaringsvideon (`komponenter/ui/Videospelare.tsx`, `lib/video.ts` med tester).
- **Sidfoten** kan visa "En tjänst från …" med länk till bolagets webbplats (`sajt.foretag.namn`), men namnet är avstängt (null) sedan 2026-11-12. Org.nr och adress fylls i när de är bekräftade.
- **"Boka möte" bara i menyn högst upp** (och mobilmenyn) sedan 2026-11-12. Övriga platser (priskortet, avslutningen, under teamet, mobilens knapprad) slås på igen i `sajt.uppstartsmote.platser`. Priskortet har då ingen knapp förrän registreringslänken finns.
- **Vanliga frågor:** svaret på "Vad händer om en kund svarar på sms:et?" säger att tjänsten inte har någon inkorg för svar. Ändra det om en inkorg byggs.
- **Platshållare och FAQ-utkast är dolda** (`sajt.visaPlatshallare: false` sedan 2026-11-12, eftersom sidan är live). Sätt `true` lokalt för att se vad som saknas: löftet om hjälp att komma igång (`sajt.uppstartshjalp`), provperioden, registreringslänken och FAQ-svaren som är utkast.
- **Korten i "Så fungerar det" visar texten direkt** (2026-11-12): kundraderna animeras inte in, och kortbytet är en snabb vändning (0,12 s ut + 0,26 s in i `Stegscen.tsx`, förut 0,38 + 0,38 s). Bara små detaljer rör sig efteråt: strecket och "Klar", knapparna som slås på och de gröna bockarna (`StegVyer.tsx`). Svävarnas utgång är lika snabb som kortets (`Svavare.tsx`), annars får bytet vänta på dem.
- **Före/efter-scenerna** (`ForeEfter.tsx`) är borttagna sedan 2026-10-22 och ersatta av tidslinjen. De finns i git-historiken.
- **SMS-tecken:** ett tankstreck (–), typografiska citattecken eller emoji gör hela SMS:et till UCS-2 (70 tecken per del i stället för 160) och kan nästan fördubbla kostnaden. Bra att veta för produktens SMS-editor.
- **Loggan är spårad från en PNG**, sedan 2026-10-24 från `public/logos/respark-logga-svart.png` (gnista + svart ord). Den ersatte den första loggan, som hade ett tjockare brunt ord och en större gnista. Spårningen: potrace på en 4× förstorad bild med bildens genomskinlighet som täckning, lätt utjämnad (blur 2,5 px, `optTolerance` 0,4) så att kanterna inte blir vågiga när loggan är stor i sidfoten. Avvikelsen mot originalet är under 2 %. Ordet är rent svart (`#000000`), uppmätt i originalet. Bladens färgövergångar är uppmätta i originalet. Favicon (`icon.svg`, `favicon.ico`) är omgjorda från den nya gnistan. Konturerna ligger i `gnistaData.ts` (märket) och `loggaOrdData.ts` (ordet). De är uppdelade så att klientkomponenter som bara visar gnistan inte drar med sig ordets ~10 kB. Kommer en ny logga är det enklast att få den som SVG och ersätta konturerna. **Färgövergångarna behöver unika id:n** (`useOvergangsId`), eftersom loggan finns flera gånger på sidan.
- **Menyn får loggan som prop** (`<Navigering logga={<Ordmarke />} />`). Menyn är en klientkomponent, och så hamnar inte loggans konturer i dess JavaScript.
- **Cache Components** är på (Next 16-standard). Aktuell tid får inte läsas vid förrendering, så årtalet i sidfoten hämtas med `"use cache"`.

## Idéer till nästa steg

- Kort förklaringsvideo (ca 25 s): lista → påminnelse → kunden bokar → vilka som kom tillbaka. Lägg länken i `video.url`, så visas sektionen.
- Egna partnersidor (`/medlem/förbund`) om förbunden vill ha en egen länk att dela.
- Riktiga skärmbilder från produkten bredvid exempelvyerna när produktens gränssnitt är klart.
- Enkel analys (t.ex. Vercel Analytics) för att mäta klick på "Kom igång" per förbund.
