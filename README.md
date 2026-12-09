# DiagnoseMyCar demonstration website

A static demonstration built with HTML5, CSS3 and vanilla JavaScript. It needs no packages, build commands, backend, database or paid dependencies.

## Run locally

Open `index.html` directly in a modern browser, or open this folder in VS Code and use Live Server. The six main pages link to one another with relative paths. The booking and enquiry forms open a pre-filled WhatsApp message; the visitor must review and send it. Requests are subject to confirmation and no appointment is scheduled automatically. The report is a demonstration and does not communicate with a vehicle.

## Change company information

Search the HTML files for `076 3111 936`, `+27763111936`, `27763111936` and `papakarea@gmail.com` to update the visible contact details and the `tel:`, `mailto:` and WhatsApp links. Update the WhatsApp destination in `assets/js/booking.js` as well. The downloadable PDF contains contact information and must be regenerated if it changes. Confirm service availability, coverage, hours and pricing with the company before publication.

## Images and branding

The supplied company logo is in `assets/images/DiagnoseMyCar Diagnostic Logo.png` and appears in each page header. To replace it, update that file or change the image path in each header; keep meaningful alternative text. The automotive illustration and SVG favicon are in `assets/images/`. To replace the hero illustration, update its URL in `assets/css/style.css`; use optimised, licensed imagery. The anonymised sample PDF is `assets/documents/diagnostic-sample-report.pdf`. Update the PDF and HTML together if the sample changes.

Page titles, descriptions and Open Graph text are in each HTML head. Social previews work best with an absolute, publicly hosted `og:image` URL; add one after a final domain and approved sharing image are available. No public site URL is assumed here.

## Static deployment

- **Vercel:** import the repository as a static project, leave the build command empty and use the repository root as the output directory.
- **GitHub Pages:** publish the repository root from your chosen branch in the repository's Pages settings. `404.html` is used by GitHub Pages for missing paths.
- **Shared hosting:** upload all HTML files and the complete `assets` directory to the document root. Configure the host to serve `404.html` for missing pages if it does not do so automatically. Host-specific 404 behaviour should be verified after deployment.

Keep the directory structure unchanged. Test the live site's contact links, PDF download and 404 response after deployment. Email and telephone links require a configured mail app or phone handler; WhatsApp requires an available WhatsApp app or web session.

## Outstanding placeholders

Operating hours and service area still require confirmation. Service offerings are demonstration content until confirmed. No street address, certifications, company history or customer reviews have been invented.

The automotive photographs are AI-generated illustrative imagery for this demonstration; they do not depict verified company premises or employees. The locally stored JPEGs are in `assets/images/diagnostics/`, `assets/images/services/` and `assets/images/about/`.

## Search indexing

The site uses `noindex, follow` while business information and demonstration content await approval. Remove that directive and add a sitemap only after approval. Canonical URLs point to `https://diagnosemycar.vercel.app/`; update them if the production domain changes.
