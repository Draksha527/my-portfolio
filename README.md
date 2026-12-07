# My Portfolio

A responsive, single-page professional portfolio built with plain HTML, CSS, and JavaScript. It has no build step or package dependencies.

## View the website

Open `index.html` in a browser. For local development, you can also start a static server from this folder, such as VS Code's Live Server extension.

## Mobile layout and profile photo

The site uses a mobile-first layout with a collapsible navigation menu, touch-sized controls, and responsive cards. No profile photo is currently included, so the Home section shows an editable placeholder instead of an invented image.

To add your photo, save an optimized image as `assets/profile-photo.jpg`, then replace the `profile-photo-placeholder` element in `index.html` with:

```html
<img class="profile-photo" src="assets/profile-photo.jpg" alt="Vaddimukkala Drakshayani" width="112" height="112" fetchpriority="high" decoding="async">
```

Use a compressed WebP or JPEG image that is square-cropped; set the `src` to its actual file path if you choose a different name. The photo should be small enough for quick mobile loading.

## Personalize your portfolio

Open `index.html` in a text editor to update the portfolio. It includes Vaddimukkala Drakshayani's provided education, HTML/CSS/Python/Java/JavaScript skills, three project cards, and public email/GitHub/LinkedIn links. The Web UI Project description and technologies remain prompts because those details were not supplied. Add only accurate information.

- **Education:** B.Tech, Intermediate, and SSC details are included as provided. Edit their education cards to update them.
- **Technical skills:** HTML, CSS, Python, Java, and JavaScript are listed. Add other technologies only if they are accurate.
- **Projects:** The Placement Management System and Personal Portfolio Website entries use the descriptions and technologies provided. The Portfolio Website links to this repository. Add a verified repository URL to another project only when one is available. Copy an `<article class="project-card">` block to add another project.
- **Resume:** The home-page button opens an email request for a resume. No resume file was provided or added.
- **Certifications and achievements:** No credentials or achievements were supplied, so both cards say that none are listed. Replace this text with verified items if you have them. Add certificate PDFs to the `certificates` folder and link only to files that exist.
- **Contact:** The section publicly lists email, GitHub, and LinkedIn; it does not display a phone number. The contact form uses a `mailto:` link to open the visitor's email app with the message prepared. There is no server-side form handler, so the website does not send or store form submissions; the visitor must review and send the email from their email app.
- **Colors and layout:** Edit the CSS custom properties at the top of `styles.css`. The stylesheet includes layouts for phones and larger screens.

## Add certificate PDFs

1. Copy your PDF certificate into the existing `certificates` folder.
2. Update the Certifications card in `index.html` with the certificate name, issuing organization, and date.
3. Add a link to the PDF only after the file exists, for example `certificates/web-development.pdf`.
4. Duplicate the recognition card for additional verified certificates.

No certificate files or credentials are included.

## Files

- `index.html` - page content and editable personal details.
- `styles.css` - colors, typography, spacing, and responsive design.
- `script.js` - mobile navigation and automatically updated copyright year.
