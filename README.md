# Dhanvantari College of Pharmacy — Website

Responsive animated website built with HTML, CSS, JavaScript and Vite. Includes optional Three.js 3D molecule, scroll reveals, responsive navigation, course cards, supplied campus video and Independence Day photo gallery.

## Run locally
1. Install Node.js (LTS recommended).
2. Extract this ZIP and open the project folder in a terminal.
3. Run `npm install` then `npm run start`.
4. Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
Run `npm run build`. The production site is generated in `dist/`.

## GitHub Pages
For the custom domain `dhanvantaripharmacy.com`, keep Vite base `/` and publish the contents of `dist/` using GitHub Pages or a GitHub Actions Pages workflow. `public/CNAME` is included. If publishing to a repository subpath instead, set the Vite `base` accordingly.

## Update the site
- `public/assets/campus-tour.mp4`: replace the campus video.
- `public/assets/independence-group.jpg`, `flag-hoisting.jpg`, `flag-ceremony.jpg`: replace or add college event photographs.
- `index.html`: edit content, course names and contact details.
- `src/style.css`: update theme and responsive layout.
- `src/main.js`: navigation, reveal effects and Three.js 3D sculpture.

## Before going live
Confirm course approvals, eligibility, intake, fees, accreditation, faculty details and official address with the college. Phone numbers, email and address currently shown were read from the supplied video end card and should be verified. The Three.js effect loads from a CDN; the website content remains available if the CDN is blocked.

## No dependency installation required
This project uses Node.js built-in modules only. You can run `npm run start` directly after extracting the ZIP; no `npm install` is needed. Node.js 18+ is recommended.
