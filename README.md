# PartnerDesk

لوحة محلية لتسيير عروض الأفلييت، متابعة العملاء، وتحليل الأرباح. اختَر العربية أو الإنجليزية أو الفرنسية. راجع كل مسودة وإفصاح العمولة قبل النشر اليدوي.

PartnerDesk is a single-owner workspace for affiliate campaigns across networks. Track multiple currencies, including DZD, without assuming that a network supports your country. Check eligibility and payout terms directly with each provider.

## Start

1. Download [the standalone HTML](docs/index.html) using GitHub's raw download button. Open the saved file in a modern browser with IndexedDB and Web Crypto enabled. No account is required. File storage varies by browser and file path. Keep an encrypted export before moving the file.
2. Alternatively run `python -m http.server 8080 --bind 127.0.0.1 --directory docs` and open http://127.0.0.1:8080/. Use the same address each time. After the service worker takes control, the public shell supports offline reload. Installation requires HTTPS or localhost and a compatible browser.
3. Try the removable sample, then enter one real offer, its source, verified claims and affiliate link. Follow the [campaign guide](GUIDE.md). Drafts for global campaigns can be in English even when controls use another language.
4. For protected hosting follow [deployment](DEPLOY.md). Review [privacy](PRIVACY.md) and [changes](CHANGELOG.md) before upgrading.

![Arabic desktop demo with synthetic data](images/demo-1280.png)

<img src="images/demo-390.png" alt="French mobile demo with synthetic data" width="320">

## Data and recovery

Schema 4 uses IndexedDB. On first initialization at the same origin and browser profile, the app backs up legacy inputs from `pdStudio3`, `partnerdesk1` and `partnerdeskOffline1`. Identical records across keys are deduplicated. Legacy keys remain in place. The previous saved state is retained locally. Clearing browser storage can remove all of these copies.

Export before upgrading or switching domains. On corruption, download the raw payload first, then use recovery or import a known good backup. Treat raw files and CSV as private. Encrypted exports use Web Crypto AES-256-GCM with PBKDF2 and 600,000 iterations. Use a unique passphrase of at least 12 characters. Lost passphrases cannot be recovered.

## Development

Use Node 24, Python 3.12 and a clean checkout.

```sh
npm ci
python -m pip install -r requirements.txt
python -m playwright install --with-deps chromium
npm run lint
npm test
npm run build
git diff --exit-code -- docs pages
```

Edit src/ and worker/ plus the Worker entry worker.js. Run the esbuild build before testing local UI changes and commit generated output. The pipeline tests checked-in artifacts and then checks reproducibility. Lint includes ESLint, TypeScript checking for JavaScript and Prettier. Playwright uses its installed Chromium or a detected system browser. Override with CHROMIUM_EXECUTABLE if needed. Run `python shots.py` to regenerate demo screenshots.

Unit and Worker tests run in Node. D1 tests use a SQLite adapter. Browser tests use sample data and simulated endpoints. Perform a staging check with real bindings before any production rollout.

## License

[MIT](LICENSE) © 2026 SELLERXP.
