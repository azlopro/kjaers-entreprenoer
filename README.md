# Kjær's Entreprenørforretning — spekulativt udkast

Hjemmeside bygget med [Hugo](https://gohugo.io), til hosting på Cloudflare. Samme opskrift som Revisionskontoret-, Riishøj-, HP Service Tech- og K Regnskab-sitene.

## Status: kladde — lavet uden kundekontakt

Bygget "på spekulation" ud fra offentlige CVR-oplysninger, ligesom K Regnskab-sitet. Ikke vist til Michael Kjær Marquardsen endnu.

**Baggrund for leadet:** Firmaet havde tidligere en hjemmeside på xn--kjrs-entreprenr-ylb23a.dk ("kjærs-entreprenør.dk"), som nu er død (DNS SERVFAIL). CVR viser firmaet som aktivt og ikke i økonomiske vanskeligheder. Ingen Facebook-side fundet ved research 18/7-2026 (bemærk: der findes et lignende, men ANDET firma, "KJ Entreprenør Forretning ApS" på Vorsøvej, som har en fungerende side kj-ent.dk — forveksl ikke de to).

**Mangler før det kan gå i luften:**
1. **Konkrete ydelser.** `data/ydelser.yaml` bruger de tre kategorier (kloak/jord/beton), som stod på den gamle, nu døde hjemmeside. Ikke bekræftet af Michael.
2. **Billeder.** Ingen rigtige billeder af firmaets arbejde endnu. Hero-grafikken er en selvlavet teknisk tegning (SVG, `assets/billeder/hero-tegning.svg`) i stedet for en generisk stockfoto af en tilfældig håndværker. Erstat gerne dele af sitet med rigtige billeder, når/hvis de bliver tilgængelige.
3. **Domænenavn.** `kjaers-entreprenoer.dk` i `hugo.toml`/`wrangler.jsonc` er kun et forslag. Det gamle domæne (kjærs-entreprenør.dk) er teknisk set stadig deres, men peger ikke på noget — afklar om det skal genoplives i stedet.

## Design

Distinkt fra de andre kundesites: en byggeteknisk tegning ("blueprint") som gennemgående koncept, fordi kloak/jord/beton-arbejde faktisk producerer den slags tegninger. Space Grotesk (selvhostet) til overskrifter, blåprint-blå + sikkerhedsgul palette, millimeterpapir-gitter som baggrundstekstur, en selvlavet SVG-tegning af en kloakledning under terræn (dybdemål, brønde, kote-markør) i stedet for en stockfoto i heroen.

## Lokal udvikling

```bash
hugo server          # dev-server på http://localhost:1313
hugo --gc --minify   # produktion-build til public/
```

## Deploy på Cloudflare

Endnu ikke oprettet noget Cloudflare-projekt. Se kommentarer i `wrangler.jsonc`.
