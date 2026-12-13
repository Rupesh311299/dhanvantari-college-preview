# Dhanvantari College of Pharmacy — Preview Website

Responsive premium college website with the supplied official DP Foundation logo, campus-tour video, Independence Day gallery, programme information, leadership names, contact details and Instagram link.

## GitHub Pages preview
Upload the project contents to `dhanvantari-college-preview`. Configure GitHub Actions to run `node build.mjs` and publish `dist/`. Do not add a `CNAME` file to this preview repository; this ZIP intentionally excludes it so the live custom domain remains untouched.

Asset paths are relative (`./src/...` and `./assets/...`) so the site works under the GitHub repository subpath.

## Local run / build
Requires Node.js 18+. Run `npm run start` to preview locally or `npm run build` to generate `dist/`. No `npm install` is needed.

Before publishing to the main domain, verify course approvals, eligibility, admissions information, email, phone numbers, address and leadership titles with the college. Add `CNAME` containing `dhanvantaripharmacy.com` only when intentionally deploying to the main domain.
