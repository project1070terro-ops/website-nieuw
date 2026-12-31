# Project 15/70 — Agent Notes

## Development

Start the Vite development server with:

```bash
npm run dev
```

This runs `vite --host 0.0.0.0 --cors` and makes the site available on the local network.

- Local URL: `http://localhost:5173/`
- Network URL (laptop on this Wi-Fi): `http://192.168.0.124:5173/`

The server must be restarted each session; it does not run in the background across sessions.

## Build & Preview

```bash
npm run build    # production build
npm run preview  # preview the production build
```

## Project Structure

- React + TypeScript + Vite
- CSS in `src/index.css`
- Translation content in `src/constants.ts` (NL, EN, ES)
- Client-side page switching in `src/App.tsx` (no React Router)

## Git

- Local branch: `master`
- Remote branch: `origin/main` (preview), `origin/master` (Cloudflare Pages Production)
- Push commands:

```bash
# Production (Cloudflare Pages) — leidt naar project1570.pages.dev
git push origin master:master

# Preview / backup naar main
git push origin master:main
```

- Commit author for this project:

```bash
git -c user.name="Project 15/70" -c user.email="project1070terro@gmail.com" commit -a -m "..."
```

## Supabase (donatiedatabase)

De donaties staan in het eigen Supabase-project van de gebruiker (organisatie `project1570`, project `project1070terro-ops's Project`, regio eu-west-2).

**Zo kom je er (voor de gebruiker):**

1. Ga naar https://supabase.com → **Sign in** → **Continue with GitHub** (account `project1070terro-ops`)
2. Klik op de organisatie **project1570** → project **"project1070terro-ops's Project"**
3. **Table Editor** (linkermenu) → tabel **donations**: hier kun je donaties bekijken, aanpassen of testdonaties verwijderen
4. **SQL Editor** (linkermenu): voor database-wijzigingen
5. **Project Settings → API Keys**: hier staan de Project URL en publishable key (staan ook in `.env`)

De tabel is opgezet via `supabase/migrations/20260830143653_create_project1070_donations.sql`. RLS-policies: publiek mag SELECT + INSERT, geen UPDATE/DELETE (wissen kan dus enkel via het dashboard).

## Save the Children meeting 15/1 — open punten

### Vragenlijst voor Vera

1. **Donatiebedragen op de StC-pagina**
   - Kunnen we de standaardkeuzes afstemmen op €15 / €35 / €50 / €80?
   - Kunnen we aparte sponsorpakketten Brons €250 / Zilver €500 / Goud €1000 maken?
   - Werkt de `?amount=...`-parameter in de URL officieel en betrouwbaar?

2. **Bedrijven / zakelijke sponsoring**
   - Hoe regelen we een bedrijfsdonatie met fiscaal attest?
   - Kunnen bedrijven een sponsorpakket selecteren en rechtstreeks aan StC betalen?
   - Wat is het verschil tussen een zakelijke donatie en een particuliere donatie in Kentaa?

3. **Terugkoppeling van donaties naar onze website**
   - **Webshop/API:** Kunnen we een read-only API-key krijgen voor de actie `project15-70` (ID `HHEunQtvjsQe`)?
   - **Webhook:** Kan StC/Kentaa automatisch een seintje sturen bij elke nieuwe donatie?
   - **Periodieke export:** Krijgen we een maandelijkse CSV/Excel met donaties en totalen? Vanaf wanneer?
   - Hoe zorgen we ervoor dat de meter op de website automatisch meeloopt met de werkelijke opbrengst?

4. **Return-URL / bedankje op onze website**
   - Kan StC na een donatie automatisch terugsturen naar `https://project1570.org/donate?thanks=1`?
   - Als dat niet kan: kunnen we via de webhook/API een bevestiging krijgen om een bedankje te tonen?

5. **Privacy en zichtbaarheid**
   - Welke gegevens mogen wij publiek tonen (naam, bedrag, bedrijf)?
   - Hoe zien we of een donor zijn naam heeft afgeschermd?
   - Is er een opt-in/opt-out voor het tonen van namen op onze website?

6. **Widget / insluitcode**
   - Kunnen we de widget breder of responsief maken voor onze website?
   - Is er een knop/URL voor een “Ander bedrag” of “Anders” binnen de widget?

7. **Supabase / database**
   - Moeten wij onze database al aanpassen om donaties te synchroniseren, of regelt StC de synchronisatie?
   - Als we API-data binnenkrijgen: mag die server-side in onze eigen database komen?
   - Welke gegevens krijgen we minimaal per donatie (ID, naam, bedrag, datum, privacy-flag)?

8. **E-mail en communicatie**
   - Is `project1570.org` inmiddels ge-whitelist bij jullie mailserver?
   - Kunnen donateurs zich inschrijven voor projectnieuws via de StC-pagina?
   - Worden donatiebevestigingen verstuurd door StC of kunnen wij die ook ontvangen?

9. **Planning**
   - Wanneer kan de StC-actiepagina volledig live?
   - Wanneer verwachten jullie een antwoord van IT over API/webhook/preset bedragen?
   - Hebben jullie nog iets nodig van ons (teksten, afbeeldingen, logo’s) voor de actiepagina?

10. **Footer-link Save the Children**
    - Naar welke pagina kunnen we het StC-logo in onze footer linken, zodat bezoekers niet meteen op een generieke doneerpagina landen?
    - We zoeken een URL die uitlegt naar welke actie/campagne de Project 15/70-donaties gaan (bijv. een campagnepagina of ‘over ons’-pagina).
    - Voorgestelde begeleidende tekst: “Klik op het logo en ontdek waar jouw donatie het verschil maakt.”
