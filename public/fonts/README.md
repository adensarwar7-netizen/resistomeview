# Self-hosted fonts

Every family the interface uses is stored here so the app makes **no outbound font request at
runtime**. `src/index.css` declares the matching `@font-face` rules.

| File | Family | Source | Licence |
| --- | --- | --- | --- |
| `inter-latin.woff2` | Inter 400-700 (variable) | Google Fonts, `latin` subset | SIL Open Font License 1.1 |
| `inter-latin-ext.woff2` | Inter 400-700 (variable) | Google Fonts, `latin-ext` subset | SIL Open Font License 1.1 |
| `inter-greek.woff2` | Inter 400-700 (variable) | Google Fonts, `greek` subset | SIL Open Font License 1.1 |
| `noto-nastaliq-urdu-arabic.woff2` | Noto Nastaliq Urdu 400-700 (variable) | Google Fonts, `arabic` subset | SIL Open Font License 1.1 |

The Inter `greek` subset is kept because class labels such as *β-lactams* rely on U+03B2.
The Nastaliq `latin` and `latin-ext` subsets were deliberately **not** downloaded: Latin text is
always served by Inter, which is first in every font stack in this project.

Both families are licensed under the SIL Open Font License 1.1, which permits bundling and
redistribution inside an application. Full terms: https://openfontlicense.org

To refresh a subset, request the CSS with a modern User-Agent and copy the `woff2` URL for the
subset you want:

```sh
curl -A "Mozilla/5.0 Chrome/120" \
  "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400..700&display=swap"
```
