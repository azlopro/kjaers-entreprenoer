# Kjær's Entreprenørforretning — spekulativt udkast

Hjemmeside bygget med [Hugo](https://gohugo.io), til hosting på Cloudflare. Samme opskrift som Revisionskontoret-, Riishøj-, HP Service Tech- og K Regnskab-sitene.

## Status: kladde — lavet uden kundekontakt

Bygget "på spekulation" ud fra offentlige CVR-oplysninger, ligesom K Regnskab-sitet. Ikke vist til Michael Kjær Marquardsen endnu.

**Baggrund for leadet:** Firmaet havde tidligere en hjemmeside på xn--kjrs-entreprenr-ylb23a.dk ("kjærs-entreprenør.dk"), som nu er død (DNS SERVFAIL). CVR viser firmaet som aktivt og ikke i økonomiske vanskeligheder. Ingen Facebook-side fundet ved research 18/7-2026 (bemærk: der findes et lignende, men ANDET firma, "KJ Entreprenør Forretning ApS" på Vorsøvej, som har en fungerende side kj-ent.dk — forveksl ikke de to).

**Opdateret 19/7-2026 — Christian tilføjede firmaets eget logo og 16 rigtige billeder fra Facebook:**

1. ~~Konkrete ydelser~~ — løst. Firmaets eget logo (`assets/billeder/logo-firma.png`, fra siden af servicevognen) viser de fire rigtige kategorier i denne rækkefølge: **Kloak, Belægning, Jord, Beton** — samt at Michael er **aut. kloakmester** (en beskyttet titel, tilføjet i copy). `data/ydelser.yaml` er opdateret til at matche. Christian delte desuden 19/7 et gammelt stillingsopslag fra firmaet ("Entreprenør søges til jord- og betonarbejde m.m.") — beskrivelserne under hver kategori samt om-os-teksten er nu tæt parafraseret derfra (udgravning, sandpude, støbearbejde til nybyggeri, anlægning af græsplæner, egne maskiner), ikke længere rent gættet ud fra branchekoden. Stadig ikke Michaels ord om selve SITET, men nu grundet i noget firmaet faktisk selv har skrevet.
2. ~~Billeder~~ — løst for hero + ydelser-siden. `assets/billeder/hero-vogn.jpg` (servicevognen i en mark, tydelig branding) bruges nu som hero-baggrund — filen hed selv "billedeafvogn-til-hero.jpg", så det var tydeligt tiltænkt. Et rigtigt billede pr. ydelseskategori er valgt ud fra de 16 Facebook-billeder og matchet til korrekt fag. Den selvlavede tekniske tegning (`hero-tegning.svg`) er IKKE fjernet — den er flyttet ned til at illustrere "Et lokalt entreprenørfirma"-sektionen i stedet.
   - **~10 ubrugte billeder** ligger stadig i `assets/billeder/fb-raw/` — gode kandidater til en fremtidig referencer-/galleri-side, ikke brugt endnu for ikke at overfylde sitet.
3. **Domænenavn** — stadig uafklaret. `kjaers-entreprenoer.dk` er kun et forslag. Det gamle domæne (kjærs-entreprenør.dk) er teknisk set stadig deres, men peger ikke på noget.
4. **CVR-uoverensstemmelse opdaget:** Servicevognens påmaling viser CVR 33822839 (den gamle enkeltmandsvirksomhed), mens sitet bruger 44791595 (den nuværende, aktive ApS — bekræftet korrekt i CVR-registret). Vognen er sandsynligvis bare ikke ompaint siden omdannelsen til ApS. Værd at nævne over for Michael, men ApS-nummeret er det juridisk korrekte at bruge.

## Design

Distinkt fra de andre kundesites: en byggeteknisk tegning ("blueprint") som gennemgående koncept, fordi kloak/jord/beton-arbejde faktisk producerer den slags tegninger. Space Grotesk (selvhostet) til overskrifter, blåprint-blå + sikkerhedsgul palette, millimeterpapir-gitter som baggrundstekstur, en selvlavet SVG-tegning af en kloakledning under terræn (dybdemål, brønde, kote-markør) i stedet for en stockfoto i heroen.

## Lokal udvikling

```bash
hugo server          # dev-server på http://localhost:1313
hugo --gc --minify   # produktion-build til public/
```

## Deploy på Cloudflare

Endnu ikke oprettet noget Cloudflare-projekt. Se kommentarer i `wrangler.jsonc`.
