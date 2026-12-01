# Sakshi S Kabbakki — Developer Portfolio

A modern, responsive personal portfolio built with **React 19 + Vite + Tailwind CSS v4**.

## Getting started

```bash
npm install
npm run dev      # development server at http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Updating content

Almost everything lives in one file: **`src/data/content.js`**

| What            | Where in `content.js`  | Notes                                                                 |
|-----------------|------------------------|-----------------------------------------------------------------------|
| Name / email / socials | `personal`       | Set `github` and `linkedin` to your URLs (they're `null` for now)     |
| About text      | `about`                | Paragraphs and highlight chips                                       |
| Skills          | `skills`               | Cards with name, monogram letter, accent color and description        |
| Education       | `education`            | College, degree, semester, CGPA                                       |
| Projects        | `projects`             | See below                                                             |
| Learning goals | `learningJourney`      | Focus cards                                                           |
| Achievements    | `achievements`         | Add `{ title, description, tag, date }` objects; empty list shows a placeholder |

### Adding a project

Replace a placeholder entry with:

```js
{
  id: 'my-project',
  status: 'completed',
  name: 'Project Name',
  description: 'What it does and what you built.',
  tech: ['C', 'Java'],
  github: 'https://github.com/your-username/repo',
  demo: 'https://your-demo-link.example',
}
```

`github` and `demo` are optional — the icons only appear when the links exist. Keep
`status: 'placeholder'` for projects that aren't finished yet.

## Structure

```
src/
  App.jsx                # section composition
  index.css              # theme, glassmorphism, buttons, animations
  data/content.js        # ← edit this for all personal content
  hooks/useReveal.jsx    # scroll-reveal via IntersectionObserver
  components/            # Navbar, Hero, About, Skills, Education,
                         # Projects, Journey, Achievements, Contact,
                         # Footer, BackToTop, Section
```

## Notes

- The contact form validates name, email and message, then opens the visitor's
  email client addressed to your Gmail. To use a real backend (e.g.
  Formspree), point the form's submit handler at your endpoint.
- SEO meta tags live in `index.html`.
