# GO-LIVE checklist for thomascurtiss.com v2

The preview stays blocked. Do not apply these steps until TC approves launch. The domain stays at GoDaddy until TC decides otherwise.

1. Remove noindex and nofollow from every public page's robots meta tag. Keep max-image-preview:large. Keep thank-you/ as noindex.
2. Open robots.txt: replace "Disallow: /" with "Allow: /" and uncomment the Sitemap line for https://thomascurtiss.com/sitemap.xml.
3. Redirects: GitHub Pages cannot send 301s. If production moves to Netlify or Cloudflare Pages, deploy v2/_redirects. If production stays on GitHub Pages, the meta-refresh stub pages in this folder are the fallback. The full map is redirects.csv and REDIRECTS.md.
4. The lead forms are connected to Web3Forms (approved by TC Dec 30). At cutover, change the hidden redirect field on every lead form from https://thomascurtiss.github.io/thomascurtiss-preview/v2/thank-you/ to https://thomascurtiss.com/thank-you/. The cutover build script, checks/build_cutover.py, makes this change in the production copy.
5. Resolve every item in CONFIRM-TC.md and remove the [Sample] markers TC has confirmed.
6. Submit sitemap.xml in Google Search Console and check the old URLs redirect in one hop.
7. After publishing blog posts, confirm the featured image fills og:image in a share-preview debugger.

## Cutover: publish the image files at the production root

The v2 preview lives under /v2/ on GitHub Pages. At cutover, publish the contents of v2/ at the root of https://thomascurtiss.com/, not under a /v2/ folder.
Make sure these files are placed at exactly these production paths:

- v2/assets/img/og-office-1200x630.jpg -> /assets/img/og-office-1200x630.jpg -> https://thomascurtiss.com/assets/img/og-office-1200x630.jpg
- v2/assets/img/hero-poster.jpg -> /assets/img/hero-poster.jpg -> https://thomascurtiss.com/assets/img/hero-poster.jpg
- v2/assets/img/tcret-logo.png -> /assets/img/tcret-logo.png -> https://thomascurtiss.com/assets/img/tcret-logo.png

Also publish handoff-poster.jpg and handoff-poster.webp, the hero WebP, the interior image and sequence, and all other v2/assets/ files under /assets/.
Put robots.txt, sitemap.xml and llms.txt at the production root.
After cutover, run curl -I on each of the three image URLs above and confirm HTTP 200 and an image content type.
Before building the production deployment, run the checks in the repository: python3 checks/check_v2.py
Do not publish the internal documents GO-LIVE.md, CONFIRM-TC.md, REDIRECTS.md and redirects.csv to production.
To prepare the upload folder: python3 checks/build_cutover.py /path/to/new-empty-folder
This runs the check and copies the contents of v2/ to the folder root, leaving out the internal documents.
