# Fonts offered in Aparência

All self-hosted in `public/fonts/` as variable woff2 files, latin subset, loaded with
`font-display: swap`; only the two chosen in `src/content/aparencia.json` are declared and
preloaded (`src/data/appearance.js`). All are under the SIL Open Font License 1.1, which allows
bundling and self-hosting with a website.

| Id | Family | File | Weights | Source | Licence |
|---|---|---|---|---|---|
| bricolage | Bricolage Grotesque | BricolageGrotesque-var.woff2 | 200-800 | already on the site | OFL 1.1 |
| hanken | Hanken Grotesk | HankenGrotesk-var.woff2 | 100-900 | already on the site | OFL 1.1 |
| inter | Inter | Inter-var.woff2 | 100-900 | @fontsource-variable/inter 5.3.0 (latin, wght, normal) | OFL 1.1, `OFL-inter.txt` |
| nunito | Nunito (rounded) | Nunito-var.woff2 | 200-1000 | @fontsource-variable/nunito 5.3.0 | OFL 1.1, `OFL-nunito.txt` |
| lora | Lora (serif) | Lora-var.woff2 | 400-700 | @fontsource-variable/lora 5.3.0 | OFL 1.1, `OFL-lora.txt` |

Lora stops at 700, so a heading asking for 800 is drawn at 700.
