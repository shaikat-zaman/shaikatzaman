# Portfolio source structure

The public portfolio is split into focused React components so each section can be maintained independently.

```text
src/
  App.jsx                     # Site shell, header, hero, theme and section composition
  main.jsx                    # Public portfolio / admin route entry
  App.css                     # Global section styling and responsive rules
  PortfolioPolish.css         # Additional visual refinements
  index.css                   # Base styles
  components/
    About.jsx                 # About copy and personal photo archive
    Capabilities.jsx          # Services and areas of contribution
    Ventures.jsx              # bChat ventures feature
    Projects.jsx              # Selected project cards and previews
    Skills.jsx                # Skills and technologies table
    Research.jsx              # HCI research section
    Education.jsx             # Education timeline
    Experience.jsx            # Work experience cards
    ContentGallery.jsx        # Selected video gallery
    Beyond.jsx                # Activities, volunteering and training
    Recognition.jsx           # Awards and milestones
    Contact.jsx               # Contact details, social links and location map
    ContactForm.jsx           # Public form and submission state
    SectionLabel.jsx          # Shared section heading label
    ArrowLink.jsx             # Shared external link treatment
  data/
    portfolioData.js          # Portfolio content, social defaults and asset references
  AdminApp.jsx                # Separate admin dashboard entry component
  Admin.css                   # Admin dashboard styles
```

## HTML document

`index.html` already contains the standard `<!doctype html>`, `html`, `head`, `title`, and `body` elements, so the document shell was retained.

## Local development

```bash
npm install
npm run dev
```

In a second terminal, run the API:

```bash
npm run server:dev
```

Keep your private `.env` file in the project root. The downloadable source archive intentionally does not include `.env` or `node_modules`.
