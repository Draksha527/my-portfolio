# My Portfolio

A responsive, single-page professional portfolio built with plain HTML, CSS, and JavaScript. It has no build step or package dependencies.

## View the website

Open `index.html` in a browser. For local development, you can also start a static server from this folder, such as VS Code's Live Server extension.

## Personalize your portfolio

Open `index.html` in a text editor to update the portfolio. It is already personalized with Vaddimukkala Drakshayani's name, fourth-year B.Tech CSE status, HTML/CSS/Python skills, and the two projects provided. Remaining bracketed prompts mark details that have not been supplied; replace them only with accurate information. The page includes Home, About Me, Education, Technical Skills, Projects, Certifications, and Contact sections.

- **Education:** The B.Tech Computer Science and Engineering entry reflects current fourth-year study. Add Intermediate and SSC schools or dates if you want to include them.
- **Technical skills:** HTML, CSS, and Python are listed. Add other technologies only if they are accurate.
- **Projects:** The Placement Management System and Personal Portfolio Website entries use the descriptions and technologies provided. Copy an `<article class="project-card">` block to add another project.
- **Contact:** The section publicly lists email, GitHub, and LinkedIn links. The contact form uses a `mailto:` link to open the visitor's email app with the message prepared. There is no server-side form handler, so the website does not send or store form submissions; the visitor must review and send the email from their email app.
- **Colors and layout:** Edit the CSS custom properties at the top of `styles.css`. The stylesheet includes layouts for phones and larger screens.

## Add certificate PDFs

1. Create a `certificates` folder beside `index.html`.
2. Copy your PDF certificates into that folder.
3. In `index.html`, replace `[Certificate name]`, `[Issuing organization]`, and `[Year]`.
4. Change the certificate link's `href` to the matching file, for example `certificates/web-development.pdf`.
5. Copy the certificate card if you want to add more. Remove the example card if you have no certificates to list.

The sample link points to `certificates/your-certificate.pdf`; add a real PDF at that path or update the link before publishing. No certificate files or credentials are included.

## Files

- `index.html` - page content and editable personal details.
- `styles.css` - colors, typography, spacing, and responsive design.
- `script.js` - mobile navigation and automatically updated copyright year.
