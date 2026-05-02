# Nori Backend – superenkel Vercel-versjon

Dette er en liten backend-proxy for Nori.

Appen sender meldinger til:
`/api/nori-chat`

Backend sender videre til OpenAI.
API-nøkkelen skal IKKE ligge i iPhone-appen.
Den skal legges inn som miljøvariabel i Vercel:

`OPENAI_API_KEY`

## Filer

- `package.json`
- `api/nori-chat.js`

## Vercel

Importer prosjektet fra GitHub til Vercel.
Legg inn miljøvariabel:
`OPENAI_API_KEY = din_nye_nøkkel`

Når Vercel gir deg en URL, blir endepunktet:
`https://DIN-URL.vercel.app/api/nori-chat`
