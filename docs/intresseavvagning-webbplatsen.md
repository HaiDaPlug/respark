# Intresseavvägning och underlag: webbplatsen respark.se

Gäller webbplatsen, bokningen av uppstartsmöten och förfrågningar med e-post. Tjänsten Respark har egna avtal (allmänna villkor och personuppgiftsbiträdesavtal) och ingår inte här.

- **Personuppgiftsansvarig:** Khyte Automations (enskild näringsverksamhet), som tillhandahåller Respark.
- **Beslutat av ägaren:** 2026-12-06.
- **Ses över:** minst en gång om året, och när något ändras på webbplatsen (statistik, formulär, video, en ny leverantör).

## Vad som faktiskt behandlas

Läst ur koden och kontrollerat i webbläsaren 2026-12-06.

| Behandling | Uppgifter | Var |
|---|---|---|
| Visa webbplatsen | IP-adress och tekniska uppgifter från webbläsaren | Vercel |
| Boka uppstartsmöte | Namn, e-postadress, det personen själv skriver | Calendly; bokningen hamnar också i vår kalender och bekräftas med e-post |
| Förfrågningar och intresseanmälan | E-postadress och det personen skriver (namn, verksamhet, telefon, bokningssystem) | Vår e-post hos Google |

Webbplatsen sätter inga egna kakor, mäter inte besöken och har inga formulär. Typsnitten ligger på den egna servern. Calendly laddas först när besökaren öppnar bokningen, och Calendlys egen fråga om kakor döljs inte.

## Avvägningen (artikel 6.1 f)

Samma tre frågor för varje behandling: finns ett berättigat intresse, är behandlingen nödvändig för det, och väger personens intressen tyngre?

**1. Visa webbplatsen och hålla den säker**
- Intresse: att kunna visa webbplatsen och skydda den mot missbruk.
- Nödvändigt: en webbsida kan inte visas utan att servern tar emot besökarens IP-adress.
- Avvägning: uppgifterna är få och tekniska, de används inte för att känna igen eller följa besökaren, och den som besöker en webbplats väntar sig detta. Intresset väger över.

**2. Boka, hålla och följa upp ett uppstartsmöte**
- Intresse: att kunna hålla det möte som personen själv har bett om.
- Nödvändigt: utan namn och e-postadress går mötet inte att boka eller bekräfta.
- Avvägning: personen tar själv initiativet och lämnar själv uppgifterna, i sin yrkesroll. Inga känsliga uppgifter efterfrågas. Uppgifterna används bara för mötet och kontakten kring det. Intresset väger över.
- Är personen själv den som ska ingå avtalet (till exempel en enskild näringsidkare) är grunden i stället artikel 6.1 b: åtgärder på personens begäran innan ett avtal ingås.

**3. Besvara förfrågningar och intresseanmälningar**
- Intresse: att kunna svara verksamheter som är intresserade av tjänsten, och höra av oss till den som har bett om det när vi kan hjälpa dem.
- Nödvändigt: det går inte att svara utan att läsa och spara meddelandet.
- Avvägning: personen har själv skrivit till oss och väntar sig ett svar. Uppgifterna används inte till utskick som personen inte har bett om, och de lämnas inte vidare för andras marknadsföring. Intresset väger över.

Den som invänder får sina uppgifter raderade, om det inte finns en skyldighet i lag att spara dem.

## Lagring

- **Den som hört av sig eller bokat ett möte utan att bli kund:** raderas senast 12 månader efter den senaste kontakten, eller tidigare på begäran.
- **Den som blir kund:** avtalet för tjänsten gäller.
- **Bokföring:** det som är räkenskapsinformation sparas så länge bokföringslagen kräver.
- **Tekniska loggar hos Vercel:** styrs av Vercel. Vi har inte hittat någon angiven tid och lovar därför ingen.

### Rutin för radering (ska göras, annars stämmer inte integritetspolicyn)

Två gånger om året, i januari och juli: gå igenom e-posten, Calendly och kalendern och radera det som rör personer som inte blivit kunder och där den senaste kontakten är äldre än 12 månader.

Den som har anmält intresse för ett annat bokningssystem har fått ett erbjudande om rabatt som gäller när systemet får stöd. För att kunna hålla det behöver vi höra av oss till dem inom 12 månader och fråga om de vill stå kvar. Ett svar är en ny kontakt. Den som inte svarar raderas.

## Leverantörer och överföring till USA

Kontrollerat 2026-12-06 mot källorna själva.

| Leverantör | Data Privacy Framework | Avtal | Att göra |
|---|---|---|---|
| Calendly LLC | Aktiv i den officiella förteckningen | Biträdesavtalet ingår i Calendlys kundvillkor för alla konton, även gratiskonton | – |
| Vercel Inc. | Aktiv i den officiella förteckningen | Biträdesavtalet gäller enligt sin text Pro- och Enterprise-konton. Hobby nämns inte, och Hobby får enligt villkoren bara användas privat eller icke-kommersiellt | **Kontrollera vilken plan kontot har** |
| Google LLC (Workspace) | Aktiv i den officiella förteckningen | Biträdesavtalet (CDPA) ingår i nya avtal; äldre konton kan behöva godkänna det | **Kontrollera i Admin-konsolen: Kontoinställningar → Juridik och efterlevnad** |

- Förteckningen: https://www.dataprivacyframework.gov/list
- IMY om överföringar till USA: https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/overforing-till-tredje-land/overforingar-till-usa/ (överföring är tillåten utan särskilda skyddsåtgärder om mottagaren omfattas av EU–U.S. Data Privacy Framework).
- Calendly: https://calendly.com/legal/data-processing-addendum och https://calendly.com/help/calendly-cookie-management-and-banner
- Vercel: https://vercel.com/legal/dpa och https://vercel.com/legal/terms
- Google: https://cloud.google.com/terms/data-processing-addendum

Integritetspolicyn säger bara det som står här som kontrollerat. Den lovar ingen lagringstid hos leverantörerna och nämner inte vilka kakor Calendly sätter, eftersom vi inte har kunnat belägga det.

En anslutning till Data Privacy Framework kan upphöra. Kontrollera förteckningen igen minst en gång om året och ändra datumet i `src/app/integritetspolicy/page.tsx`.
