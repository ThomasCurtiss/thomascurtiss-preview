# GO-LIVE checklist for thomascurtiss.com v2

The preview stays blocked. Do not apply these steps until TC approves launch. The domain stays at GoDaddy until TC decides otherwise.

1. Remove noindex and nofollow from every public page's robots meta tag. Keep max-image-preview:large. Keep thank-you/ as noindex.
2. Open robots.txt: replace "Disallow: /" with "Allow: /" and uncomment the Sitemap line for https://thomascurtiss.com/sitemap.xml.
3. Redirects: GitHub Pages cannot send 301s. If production moves to Netlify or Cloudflare Pages, deploy v2/_redirects. If production stays on GitHub Pages, the meta-refresh stub pages in this folder are the fallback. The full map is redirects.csv and REDIRECTS.md.
4. Connect the lead forms to an approved handler (POST) and remove the demo labels. Needs TC's approval.
5. Resolve every item in CONFIRM-TC.md and remove the [Sample] markers TC has confirmed.
6. Submit sitemap.xml in Google Search Console and check the old URLs redirect in one hop.
7. After publishing blog posts, confirm the featured image fills og:image in a share-preview debugger.
