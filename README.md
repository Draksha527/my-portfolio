# My Portfolio

A responsive, single-page professional portfolio built with plain HTML, CSS, and JavaScript. It has no build step or package dependencies.

## View the website

Open `index.html` in a browser. For local development, you can also start a static server from this folder, such as VS Code's Live Server extension.

## Personalize your portfolio

Open `index.html` in a text editor and replace the bracketed prompts, such as `[Your Name]`, with your details. The page includes Home, About Me, Education, Technical Skills, Projects, Certifications, and Contact sections.

- **Education:** Fill in your B.Tech, Intermediate, and SSC details. Add grades only if you want to share them.
- **Technical skills:** Replace the prompts with technologies you actually know.
- **Projects:** The Placement Management System card is included. Describe what you built and add only the technologies, repository, or demo that apply to your project. Copy the `<article class="project-card">` block to add another project.
- **Contact:** Update the email, city, LinkedIn, and GitHub links. Remove any links you do not want to share.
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
