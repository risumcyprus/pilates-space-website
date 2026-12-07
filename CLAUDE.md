# Pilates Space website — rules for anyone working in this repository

This is the studio's public website (`www.pilatesspace.cy`, Netlify, default branch `master`).
The studio's app (client app, trainer app, CRM) lives in a separate repository,
`risumcyprus/Pilates-Space`, and is run by a separate work line. The two are linked at the
points listed below. **Breaking one of them breaks something outside this repository that
nobody here will see.** Changes at these points are agreed with Maxim first.

## Before you start

- Pull the latest `master`. Other people and chats merge here too.
- One change = one branch and one PR into `master`. Maxim merges; Netlify publishes `master`.

## Addresses other things point to — do not rename, remove or redirect without Maxim

| Address | Who points to it |
|---|---|
| `/welcome` | Google Maps business profile, Instagram bio, and every **Book** button on this site (`BOOKING_PAGE_PATH` in `lib/booking.ts`). It must always show working app links. |
| `/booking` | Temporary redirect to `/welcome` (3 Dec 2026), kept so old links still work. Redoing this page is fine — agree first where the Book buttons go. |
| `/terms`, `/privacy`, `/waiver`, `/informed-consent`, `/marketing-consent` | The app's legal documents, published here (decision 21 Nov 2026). The privacy address will go into the App Store and Google Play listings. |
| Promotion terms pages (e.g. Bring a Friend) | The app links to them: the studio enters the page address in the CRM settings of the offer. Once an address is in use, it must not change while the promotion runs. |
| `/delete-account` | The Google Play Data safety form (account deletion page, decision 7 Dec 2026). Not linked from the site on purpose; indexed and in the sitemap. Its text follows the app's deletion screen and Privacy Policy sections 9–10. |
| `public/google*.html` | Google site-ownership verification files. Do not delete. |

## Content that is not decided here

- **Legal texts** (`content/legal/*`) must match the versions published in the app. They are
  changed by the legal work line, not edited here on your own initiative.
- **App links.** Until the studio moves to its own app, the app on `/welcome` is ThinkCRM's
  Fitspace app; the store links come from Netlify environment variables
  `NEXT_PUBLIC_BOOKING_IOS_APP_URL` and `NEXT_PUBLIC_BOOKING_ANDROID_APP_URL`. The switch to the
  Pilates Space app is made together with the app's launch.
- **There is no web booking.** ThinkCRM has no client web version since 3 Dec 2026
  (`my.fitspace.cy` shows an "update your app" stub). Do not add links to `my.fitspace.cy` or
  `fitspace.cy`.

## Not this site

`app.pilatesspace.cy`, `crm.pilatesspace.cy`, `id.pilatesspace.cy` and `mail.pilatesspace.cy`
belong to the app. The domain's DNS is managed in Netlify — do not change or remove the records
for these names.
