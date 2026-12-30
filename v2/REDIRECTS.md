# 301 Redirect Map for thomascurtiss.com Rebuild

GitHub Pages cannot send HTTP 301 responses. Two deployable forms are included:

- _redirects: real 301 rules for Netlify or Cloudflare Pages.
- Meta-refresh stub pages with a canonical link, for each old path that is not already a live page. These are the GitHub Pages fallback.

The home page rule "/" to "/" was removed because it redirects to itself.
/connect-with-us, /bookings, /m/bookings and /ola/services/ready-to-buy-or-sell point to /contact/.
/events-1 points to /events/.
/about-our-team points to /team/.
All 36 older blog posts were migrated as full-text pages at the same /blog/f/<slug>/ URLs, so those rules keep the same path.
Old child sitemaps point to /sitemap.xml. Old feeds point to /blog/f.rss.
Retired member URLs (/m/login, /m/reset, /m/create, /m/create-account) point to the home page.

| Old path | New path | Status | Notes |
| --- | --- | --- | --- |
| /about-our-team | /team/ | 301 | Old GoDaddy About page -> dedicated Team URL |
| /about-our-team/ | /team/ | 301 | Trailing-slash variant |
| /blog | /blog/ | 301 | Blog index |
| /events-1 | /events/ | 301 | Old GoDaddy page -> dedicated /events/ page |
| /events-1/ | /events/ | 301 | Old GoDaddy page -> dedicated /events/ page |
| /connect-with-us | /contact/ | 301 | Old GoDaddy page -> dedicated /contact/ page |
| /connect-with-us/ | /contact/ | 301 | Old GoDaddy page -> dedicated /contact/ page |
| /bookings | /contact/ | 301 | Old GoDaddy page -> dedicated /contact/ page |
| /bookings/ | /contact/ | 301 | Old GoDaddy page -> dedicated /contact/ page |
| /privacy-policy | /privacy/ | 301 | Old GoDaddy Privacy Policy -> /privacy/ |
| /privacy-policy/ | /privacy/ | 301 | Trailing-slash variant |
| /blog/f/buy-a-home-kings-county-2027-checklist | /blog/f/buy-a-home-kings-county-2027-checklist/ | 301 | New 2027 Kings County checklist post (staged full HTML) |
| /blog/f/buying-a-home-near-nas-lemoore-a-guide-for-navy-families | /blog/f/buying-a-home-near-nas-lemoore-a-guide-for-navy-families/ | 301 | Staged full-HTML post (2026-11-17: Buying a Home Near NAS Lemoore: A Guide for Navy Families) |
| /blog/f/hidden-homeownership-costs-in-kings-tulare-counties | /blog/f/hidden-homeownership-costs-in-kings-tulare-counties/ | 301 | Migrated full text from GoDaddy (2026-11-02: Hidden Homeownership Costs in Kings & Tulare Counties) |
| /blog/f/how-to-set-the-right-price-for-your-home-from-day-one | /blog/f/how-to-set-the-right-price-for-your-home-from-day-one/ | 301 | Migrated full text from GoDaddy (2026-10-26: How to Set the Right Price for Your Home From Day One) |
| /blog/f/what-will-mortgage-rates-do-in-2027 | /blog/f/what-will-mortgage-rates-do-in-2027/ | 301 | Migrated full text from GoDaddy (2026-10-19: What Will Mortgage Rates Do in 2027?) |
| /blog/f/selling-in-2027-why-planning-now-pays-off | /blog/f/selling-in-2027-why-planning-now-pays-off/ | 301 | Migrated full text from GoDaddy (2026-10-12: Selling in 2027? Why Planning Now Pays Off) |
| /blog/f/buying-soon-rate-proof-your-home-budget | /blog/f/buying-soon-rate-proof-your-home-budget/ | 301 | Migrated full text from GoDaddy (2026-10-05: Buying Soon? Rate-Proof Your Home Budget) |
| /blog/f/will-waiting-to-buy-actually-save-you-money | /blog/f/will-waiting-to-buy-actually-save-you-money/ | 301 | Migrated full text from GoDaddy (2026-09-29: Will Waiting to Buy Actually Save You Money?) |
| /blog/f/is-this-the-best-week-to-buy-a-home-in-2026 | /blog/f/is-this-the-best-week-to-buy-a-home-in-2026/ | 301 | Migrated full text from GoDaddy (2026-09-21: Is This the Best Week to Buy a Home in 2026?) |
| /blog/f/whats-happening-to-central-valley-home-prices | /blog/f/whats-happening-to-central-valley-home-prices/ | 301 | Migrated full text from GoDaddy (2026-09-14: What's Happening to Central Valley Home Prices?) |
| /blog/f/should-you-buy-a-home-thats-been-sitting-on-market | /blog/f/should-you-buy-a-home-thats-been-sitting-on-market/ | 301 | Migrated full text from GoDaddy (2026-09-07: Should You Buy a Home That's Been Sitting On Market?) |
| /blog/f/is-your-homeowners-insurance-still-enough | /blog/f/is-your-homeowners-insurance-still-enough/ | 301 | Migrated full text from GoDaddy (2026-08-31: Is Your Homeowners Insurance Still Enough?) |
| /blog/f/do-homebuyers-have-more-negotiating-power-in-2026 | /blog/f/do-homebuyers-have-more-negotiating-power-in-2026/ | 301 | Migrated full text from GoDaddy (2026-08-24: Do Homebuyers Have More Negotiating Power in 2026?) |
| /blog/f/what-does-the-new-road-to-housing-act-mean-for-you | /blog/f/what-does-the-new-road-to-housing-act-mean-for-you/ | 301 | Migrated full text from GoDaddy (2026-08-17: What Does the New ROAD to Housing Act Mean for You?) |
| /blog/f/buying-or-building-a-pool-whats-the-better-choice | /blog/f/buying-or-building-a-pool-whats-the-better-choice/ | 301 | Migrated full text from GoDaddy (2026-08-03: Buying or Building a Pool: What's the Better Choice?) |
| /blog/f/should-you-invest-in-real-estate-what-buyers-need-to-know | /blog/f/should-you-invest-in-real-estate-what-buyers-need-to-know/ | 301 | Migrated full text from GoDaddy (2026-07-27: Should You Invest in Real Estate? What Buyers Need to Know.) |
| /blog/f/what-expenses-should-you-expect-when-buying-your-first-home | /blog/f/what-expenses-should-you-expect-when-buying-your-first-home/ | 301 | Migrated full text from GoDaddy (2026-07-20: What Expenses Should You Expect When Buying Your First Home) |
| /blog/f/what-should-you-know-before-buying-a-foreclosure | /blog/f/what-should-you-know-before-buying-a-foreclosure/ | 301 | Migrated full text from GoDaddy (2026-07-13: What Should You Know Before Buying a Foreclosure?) |
| /blog/f/could-waiting-to-buy-cost-you-more | /blog/f/could-waiting-to-buy-cost-you-more/ | 301 | Migrated full text from GoDaddy (2026-07-06: Could Waiting to Buy Cost You More?) |
| /blog/f/what-seller-concessions-can-homebuyers-negotiate | /blog/f/what-seller-concessions-can-homebuyers-negotiate/ | 301 | Migrated full text from GoDaddy (2026-06-29: What Seller Concessions Can Buyers Negotiate) |
| /blog/f/how-long-should-your-home-sit-on-the-market-before-you-worry | /blog/f/how-long-should-your-home-sit-on-the-market-before-you-worry/ | 301 | Migrated full text from GoDaddy (2026-06-22: How Long Should Your Home Sit on the Market Before You Worry?) |
| /blog/f/should-you-buy-a-house-now-or-wait-until-2033 | /blog/f/should-you-buy-a-house-now-or-wait-until-2033/ | 301 | Migrated full text from GoDaddy (2026-06-15: Should You Buy a House Now or Wait Until 2033?) |
| /blog/f/what-are-the-biggest-home-buying-red-flags | /blog/f/what-are-the-biggest-home-buying-red-flags/ | 301 | Migrated full text from GoDaddy (2026-06-08: What Are the Biggest Home Buying Red Flags) |
| /blog/f/what-are-5-ways-to-lower-your-insurance-bill | /blog/f/what-are-5-ways-to-lower-your-insurance-bill/ | 301 | Migrated full text from GoDaddy (2026-06-01: What are 5 Ways to Lower Your Insurance Bill) |
| /blog/f/do-you-really-need-20%25-down-to-buy-a-home | /blog/f/do-you-really-need-20%25-down-to-buy-a-home/ | 301 | Migrated full text from GoDaddy (2026-05-25: Do You Really Need 20% Down to Buy a Home?) |
| /blog/f/what-does-it-mean-to-be-%E2%80%9Cequity-rich%E2%80%9D-in-today%E2%80%99s-market | /blog/f/what-does-it-mean-to-be-%E2%80%9Cequity-rich%E2%80%9D-in-today%E2%80%99s-market/ | 301 | Migrated full text from GoDaddy (2026-05-18: What Does It Mean to Be “Equity Rich” in Today’s Market?) |
| /blog/f/what-down-payment-assistance-programs-are-available | /blog/f/what-down-payment-assistance-programs-are-available/ | 301 | Migrated full text from GoDaddy (2026-05-11: What Down Payment Assistance Programs Are Available) |
| /blog/f/what-home-repairs-to-watch-for-how-to-prepare-for-them | /blog/f/what-home-repairs-to-watch-for-how-to-prepare-for-them/ | 301 | Migrated full text from GoDaddy (2026-04-27: What Home Repairs to Watch For & How to Prepare for Them) |
| /blog/f/selling-your-home-this-spring-here%E2%80%99s-what-you-need-to-know | /blog/f/selling-your-home-this-spring-here%E2%80%99s-what-you-need-to-know/ | 301 | Migrated full text from GoDaddy (2026-04-20: Selling Your Home This Spring? Here’s What You Need to Know) |
| /blog/f/the-rise-of-the-single-woman-homebuyer | /blog/f/the-rise-of-the-single-woman-homebuyer/ | 301 | Migrated full text from GoDaddy (2026-04-13: The Rise of the Single Woman Homebuyer) |
| /blog/f/how-to-choose-the-right-agent-when-selling-your-home | /blog/f/how-to-choose-the-right-agent-when-selling-your-home/ | 301 | Migrated full text from GoDaddy (2026-04-06: How to Choose the Right Agent When Selling Your Home) |
| /blog/f/what-home-buyers-are-paying-more-for-in-2026 | /blog/f/what-home-buyers-are-paying-more-for-in-2026/ | 301 | Migrated full text from GoDaddy (2026-03-30: What Home Buyers Are Paying More For in 2026) |
| /blog/f/when-is-the-best-time-to-sell-your-home | /blog/f/when-is-the-best-time-to-sell-your-home/ | 301 | Migrated full text from GoDaddy (2026-03-23: When Is the Best Time to Sell Your Home?) |
| /blog/f/why-homeownership-can-be-the-most-powerful-wealth-building-tool | /blog/f/why-homeownership-can-be-the-most-powerful-wealth-building-tool/ | 301 | Migrated full text from GoDaddy (2026-03-16: Why Homeownership Can Be the Most Powerful Wealth-Building Tool) |
| /blog/f/3-pricing-mistakes-home-sellers-make-every-spring | /blog/f/3-pricing-mistakes-home-sellers-make-every-spring/ | 301 | Migrated full text from GoDaddy (2026-03-09: 3 Pricing Mistakes Home Sellers Make Every Spring) |
| /blog/f/you-may-be-able-to-afford-more-than-you-could-a-year-ago | /blog/f/you-may-be-able-to-afford-more-than-you-could-a-year-ago/ | 301 | Migrated full text from GoDaddy (2026-03-02: You May Be Able to Afford More Than You Could a Year Ago) |
| /blog/f/is-housing-really-that-bad-right-now | /blog/f/is-housing-really-that-bad-right-now/ | 301 | Migrated full text from GoDaddy (2026-02-25: Is Housing Really That Bad Right Now?) |
| /blog/f/selling-in-2026-what-buyers-really-want-it%E2%80%99s-not-what-you-think | /blog/f/selling-in-2026-what-buyers-really-want-it%E2%80%99s-not-what-you-think/ | 301 | Migrated full text from GoDaddy (2026-02-19: Selling in 2026? What Buyers Really Want, It’s not what you think) |
| /ola/services/ready-to-buy-or-sell | /contact/ | 301 | Old OLA services link -> contact page |
| /ola/services/ready-to-buy-or-sell/ | /contact/ | 301 | Trailing-slash variant |
| /m/bookings | /contact/ | 301 | Old mobile bookings link -> contact page |
| /m/bookings/ | /contact/ | 301 | Trailing-slash variant |
| /sitemap.website.xml | /sitemap.xml | 301 | Old child sitemap -> new sitemap |
| /sitemap.blog.xml | /sitemap.xml | 301 | Old child sitemap -> new sitemap |
| /sitemap.ola.xml | /sitemap.xml | 301 | Old child sitemap -> new sitemap |
| /blog/f.atom | /blog/f.rss | 301 | Old Atom feed -> RSS feed |
| /blog/f.json | /blog/f.rss | 301 | Old JSON feed -> RSS feed |
| /m/login | / | 301 | Retired member login -> home |
| /m/reset | / | 301 | Retired member reset -> home |
| /m/create | / | 301 | Retired member signup -> home |
| /m/create-account | / | 301 | Retired member signup -> home |
