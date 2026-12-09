# Tradesman Painting & Drywall (React)

## Run locally
    npm install
    npm run dev        # http://localhost:5173

## Build for upload
    npm run build      # output goes to dist/

## Push source and deployment branches

- `main` contains the React source, including `src/` and the source `public/` folder. Generated `dist/` files are ignored.
- The Git branch `public` contains only the **contents** of `dist/` at its root, including `.htaccess` and `api/`.

After editing, commit your source on `main`, then deploy:

```sh
git add .
git commit -m "Update website"
npm run deploy
```

Deployment requires a clean working tree, builds the site, pushes `main`, and updates the existing `public` branch using a temporary checkout. It preserves branch history and does not use force pushes. Git credentials must have push access to `origin`. If either push fails, fix the reported problem and run `npm run deploy` again. Your working checkout stays on `main`.

## Where things are
- src/pages/*.jsx: one component per page (Home, About, Services, ResidentialPainting, DrywallInstallation, DrywallRepair, Projects, Testimonials, Contact). Edit the JSX directly.
- src/components/Header.jsx and Footer.jsx: shared header and footer.
- src/components/Hero.jsx: homepage carousel. The slide text is in the `slides` array at the top of the file.
- src/App.jsx: routes, page titles (from src/routes.json), and the scroll-to-top behaviour.
- src/styles/theme.css: the original compiled site stylesheet (kept so the look does not change).
- public/assets: images, served as /assets/...

## Notes
- The three landing pages (residential-painting, drywall-installation, drywall-repair) include their own footers, so the shared footer is not shown on those routes.
- Home and Contact forms submit to `public/api/contact.php`. Both show sending, success, and error feedback without opening an email app.
- Page routes are loaded on demand. Gallery and luxury carousels pause when offscreen, and images load as needed.

## SEO and performance audit changes

- `npm run build` writes a separate HTML file for each public route, with its own canonical URL and page title. The HTML is a React app shell; the page content is rendered by React. `src/routes.json` is the source for titles and the generated XML sitemap. Add new public routes there as well as in `src/App.jsx`.
- The preferred origin is `https://www.tradesmanpainting.com`. The build writes `dist/sitemap.xml` and a matching sitemap reference in `dist/robots.txt`. `public/sitemap.xml` supplies the same routes during development; keep it in sync when adding a route. Apache serves real files and each route's HTML before the React fallback, so the sitemap is served as XML. Vite preview also serves the generated page metadata at extensionless URLs.
- Upload the **whole** `dist/` folder contents, including the page directories, `assets/optimized/`, `.htaccess`, `robots.txt`, and `sitemap.xml`. The Apache configuration enables text compression and long-lived asset caching where the hosting modules are available. HTML, XML, and robots.txt revalidate on each request.
- Images use WebP variants, intrinsic dimensions, and lazy loading through `src/components/Image.jsx`. Above-the-fold banners load eagerly, and the current route's hero image is preloaded. Decorative backgrounds and hidden carousel images wait until needed. Original images remain available for existing external links.
- After adding or replacing a source image in `public/assets/`, run `python scripts/optimize-images.py` (requires Pillow), then commit the generated assets and `src/data/imageDimensions.json` together with the updated source references. The generator reuses unchanged output and updates references to replaced images.
- YouTube players load when the visitor presses Play. Analytics events queue immediately; the two existing Google scripts load on the first interaction or during idle time after a three-second delay following page load.
- Run `npm run test:audit` to build and check every page's canonical tag and sitemap coverage. After deployment, rerun PageSpeed Insights for mobile and desktop; local download measurements do not predict a production Lighthouse score or hosting response time.

## Contact forms on Hostinger

1. Run `npm run build` and upload the **contents** of `dist/` to the domain's `public_html` directory. Include the hidden `.htaccess` file and the `api/` directory. The endpoint needs PHP 7.4 or newer; static-only hosting cannot execute it.
2. The sender defaults to `website@tradesmanpainting.com`. Create/verify this domain mailbox in Hostinger, or change the server-controlled `$sender` default in `public/api/contact.php` to your existing domain mailbox and rebuild. You can also configure the `CONTACT_FROM_EMAIL` server environment variable. Never use the visitor's address as the sender; their address is set as Reply-To.
3. Verify that PHP `mail()` is enabled for the hosting account and domain email authentication (SPF/DKIM) is configured. Hostinger documents PHP mail limits of 10 emails/minute and 100/day: https://www.hostinger.com/support/11393648-php-mail-limitation-explained-how-to-improve-email-delivery-with-smtp/. Use authenticated SMTP instead if the hosting account requires it or higher volume is needed.
4. Submit a test on **both** pages after upload and check the inbox/spam folders for `tradesmanpainting@gmail.com` and `nebula@digitalguider.com`. These recipients are fixed in the PHP endpoint. A success response means the hosting mail service accepted the message; only an inbox check verifies delivery.

The endpoint validates input, rejects cross-origin browser requests and header injection, includes a hidden spam trap, and limits each client IP to five attempts per ten minutes. PHP needs a writable system temporary directory for these counters. Error responses keep the visitor's form entries intact.

For local development, run `npm run dev:mail` in one terminal and `npm run dev` in another. Vite proxies `/api` to PHP on port 8000. Local mail delivery requires a configured local mail server; the normal Vite preview server does not execute PHP. `npm run test:contact` tests the PHP handler with a fake mail transport and sends no real email.
