# Hosting and deployment

**Nothing has been deployed.** Every step below is yours to run once you have approved the site's content.

## Decisions

### Framework: Astro (static output)

| Option | Verdict |
| --- | --- |
| Hand-written HTML/CSS | Fastest possible output, but every new research entry means copying page structure by hand. Harder to keep consistent over years. |
| **Astro** | **Chosen.** Outputs plain static HTML/CSS with zero client JavaScript on this site. Entries are Markdown with a validated schema, so a missing field fails the build instead of publishing a broken page. Image optimisation, self-hosted fonts and the sitemap are built in. The output is portable to any static host. |
| Eleventy / Hugo | Viable. Astro's typed content collections and image pipeline fit this site's needs with less custom code. |
| Next.js / Gatsby | More framework than a static portfolio needs. |

### Host: GitHub Pages

| Option | Notes |
| --- | --- |
| **GitHub Pages** | **Chosen.** Free and on GitHub, where your code already lives. HTTPS through Let's Encrypt, custom apex and `www` domains, and deploys from a GitHub Actions workflow on every push. Works with Namecheap's own DNS, so your nameservers do not change. Limits (1 GB site, about 100 GB a month of soft bandwidth) are far above this site's needs. A free account requires a **public** repository. |
| Cloudflare Pages / Workers | Also free and fast. Allows a private repository, but an apex domain requires moving DNS to Cloudflare nameservers. Worth considering only if you want a private repo. |
| Netlify / Vercel | Free tiers exist but have build-minute and bandwidth caps, and their free-tier terms change more often. |

## 1. Create the GitHub repository

Name the repository `sawyerdonley.com`, **not** `sawyerdonley.github.io`. That keeps your existing FoleyRoom replay at `sawyerdonley.github.io/foleyroom/` working, which matters because your résumé links to it.

```bash
cd ~/Projects/sawyerdonley.com
git add -A
git commit -m "Initial site"
gh repo create sawyerdonley/sawyerdonley.com --public --source=. --push
```

## 2. Turn on Pages with GitHub Actions

1. Go to **Repository → Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` runs on every push to `main`. Check its progress on the **Actions** tab.
4. After the first successful run, the site is live at `https://sawyerdonley.github.io/sawyerdonley.com/`. Expect broken styling at that address, because the site is built for the root of a domain. The custom domain below fixes it.

## 3. Verify the domain with GitHub (recommended, prevents takeover)

1. Go to **GitHub → your profile picture → Settings → Pages**, which is under *Code, planning, and automation*.
2. Click **Add a domain** and enter `sawyerdonley.com`.
3. GitHub shows a TXT record. The host is `_github-pages-challenge-sawyerdonley` and the value is a random string.
4. Add that TXT record in Namecheap (see the table below), wait a few minutes, then click **Verify**.

## 4. Add the custom domain to the repository (before the DNS records)

GitHub recommends adding the domain on GitHub **before** pointing DNS at it. Otherwise someone else could briefly claim it.

1. Go to **Repository → Settings → Pages → Custom domain**, enter `sawyerdonley.com` and click **Save**. With Actions deployments, GitHub does not need the `public/CNAME` file. It is kept only as a record of the intended domain.
2. The DNS check will fail until you finish step 5. That is expected.

## 5. Namecheap DNS records

1. Go to **Namecheap → Domain List → sawyerdonley.com → Manage**.
2. Under **Nameservers**, keep **Namecheap BasicDNS**.
3. Open the **Advanced DNS** tab. Under **Host Records**:
   - Delete the default **CNAME Record** `www → parkingpage.namecheap.com`.
   - Delete the default **URL Redirect Record** `@ → http://www.sawyerdonley.com/`.
   - Delete any other `@` or `www` records.
4. Add these records:

| Type | Host | Value | TTL |
| --- | --- | --- | --- |
| A Record | `@` | `185.199.108.153` | Automatic |
| A Record | `@` | `185.199.109.153` | Automatic |
| A Record | `@` | `185.199.110.153` | Automatic |
| A Record | `@` | `185.199.111.153` | Automatic |
| AAAA Record | `@` | `2606:50c0:8000::153` | Automatic |
| AAAA Record | `@` | `2606:50c0:8001::153` | Automatic |
| AAAA Record | `@` | `2606:50c0:8002::153` | Automatic |
| AAAA Record | `@` | `2606:50c0:8003::153` | Automatic |
| CNAME Record | `www` | `sawyerdonley.github.io.` | Automatic |
| TXT Record | `_github-pages-challenge-sawyerdonley` | *(value from step 3; already added)* | Automatic |

Notes on these records:

- **AAAA records** add IPv6 support. They are optional but recommended.
- **The CNAME value** must be `sawyerdonley.github.io`, with no repository name. Namecheap accepts it with or without the trailing dot.
- **Wildcard records** such as `*`: do not add them. They allow subdomain takeover.
- **Email:** to use `contact@sawyerdonley.com`, follow [EMAIL.md](EMAIL.md). Forwarding uses MX and SPF records, which do not conflict with the records above. Do not show the address on the site until it has been tested.

Values verified against GitHub's documentation, *Managing a custom domain for your GitHub Pages site*, in December 2026.

Then return to **Repository → Settings → Pages**:

1. Wait for the DNS check to pass. This can take up to 24 hours, though it is usually much faster.
2. Tick **Enforce HTTPS**. The certificate can take up to 24 hours to be issued.

GitHub then redirects `www.sawyerdonley.com` to `sawyerdonley.com`, and HTTP to HTTPS.

## 6. Check it

```bash
dig sawyerdonley.com +noall +answer -t A
```

```bash
dig www.sawyerdonley.com +noall +answer -t CNAME
```

```bash
curl -sI https://www.sawyerdonley.com | head -3
```

Then open `https://sawyerdonley.com/` and test:

- the résumé PDF
- a project page
- a missing page, which should show the custom 404

## 7. After launch

- Submit `https://sawyerdonley.com/sitemap-index.xml` in Google Search Console (free; verify with a DNS TXT record in Namecheap).
- Paste the homepage URL into LinkedIn's Post Inspector to check the preview card.
- Add the URL to your résumé, LinkedIn, GitHub profile and email signature.

## Day-to-day updates

```bash
git add -A
git commit -m "Describe the change"
git push
```

The site redeploys in about a minute.
