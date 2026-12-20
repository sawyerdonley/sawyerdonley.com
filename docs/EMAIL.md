# Setting up contact@sawyerdonley.com

The site currently shows the University of Dayton address. Change it to `contact@sawyerdonley.com` only after forwarding has been set up **and tested**. Until then, keep the address that is known to work.

This uses Namecheap's free email forwarding. Mail sent to `contact@sawyerdonley.com` is passed on to an inbox you already have. There is no mailbox at the domain and nothing to buy.

## What forwarding can and cannot do

- It receives mail only. You cannot send from `contact@sawyerdonley.com` with free forwarding. Replies go out from the inbox you forward to, so the recipient sees that address.
- It needs the domain on Namecheap BasicDNS, PremiumDNS or FreeDNS. The GitHub Pages setup in [DEPLOY.md](DEPLOY.md) keeps BasicDNS, so the two work together.
- It cannot be used together with Namecheap Private Email on the same domain.
- Do not write the destination inbox into this repository. It is configured only in the Namecheap dashboard.

## Steps

1. Sign in to Namecheap. Go to **Domain List**, then **Manage** next to `sawyerdonley.com`, then the **Advanced DNS** tab.
2. Find **Mail Settings** and choose **Email Forwarding** from the drop-down.
3. Choose **Add forwarder**. Set the alias to `contact`, and the forward-to address to your personal inbox. Save.
4. Choose **Save all changes**. Namecheap adds the MX records and an SPF `TXT` record on `@` automatically. Leave them in place: forwarding does not work without them.
5. Do not add a catch-all forwarder. It mostly attracts spam.
6. Allow about an hour before testing.

The GitHub Pages records do not conflict with these. The `A`, `AAAA` and `CNAME` records handle the website, and the MX and SPF records handle mail. The GitHub verification record is a `TXT` on its own host name, not on `@`.

## Testing (required before the site shows the address)

Send test messages **from accounts other than the destination inbox**. Messages sent from the destination to itself often do not arrive, so a test from it proves nothing.

| Test | Expected | Result |
| --- | --- | --- |
| From your UD account to `contact@sawyerdonley.com` | Arrives in your personal inbox within a few minutes | |
| From a second, unrelated account (for example a friend's) | Arrives, and is not in spam | |
| Check the spam or junk folder in the destination inbox | Nothing from the tests is there | |
| Reply to one test message | The reply arrives; note which address it shows as the sender | |
| Check the MX records: `dig MX sawyerdonley.com +short` | Namecheap forwarding servers are listed | |

If a message does not arrive after an hour, check that **Email Forwarding** is still selected under Mail Settings and that the MX and SPF records exist.

## After the tests pass

1. In `src/data/site.ts`, set `email: 'contact@sawyerdonley.com'`.
2. Run `npm run resume:pdf` to rebuild the site and the résumé PDF with the new address.
3. Check the home, About, Contact and Résumé pages and the PDF, then publish as described in [DEPLOY.md](DEPLOY.md).
