# Minimalist Blog with Astro and Sanity

A clean, modern blog built with Astro and powered by Sanity CMS. This project provides a minimalist design that puts your content first.

## Features

- 🚀 **Built with Astro** - Fast performance and minimal JavaScript
- 📝 **Sanity CMS Integration** - Powerful content management
- 🎨 **Minimalist Design** - Clean, modern UI that focuses on content
- 📱 **Fully Responsive** - Looks great on all devices
- 🔍 **SEO Friendly** - Optimized for search engines
- 🌈 **TailwindCSS** - For styling with utility classes

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Sanity account (free tier available)

### Installation

1. Clone this repository
2. Install dependencies:

```bash
npm install
```

### Sanity Setup

1. Create a new Sanity project at [sanity.io](https://www.sanity.io/)
2. Update the Sanity configuration in `src/lib/sanity.js` with your project ID:

```js
export const client = createClient({
  projectId: 'your-project-id', // Replace with your Sanity project ID
  dataset: 'production',
  apiVersion: '2023-05-03',
  useCdn: true,
});
```

3. Set up your Sanity schema with the following content types:
   - Post (with fields for title, slug, excerpt, mainImage, body, publishedAt, categories, author)
   - Author (with fields for name, image, bio)
   - Category (with fields for title, description)

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |

## Project Structure

```
/
├── public/            # Static assets
├── src/
│   ├── assets/        # Images and other assets
│   ├── components/    # UI components
│   │   ├── BlogPost.astro  # Blog post card component
│   ├── layouts/       # Page layouts
│   │   └── Layout.astro     # Main layout
│   ├── lib/           # Utility functions
│   │   └── sanity.js        # Sanity client setup
│   ├── pages/         # Pages
│   │   ├── index.astro      # Home page
│   │   └── blog/            # Blog pages
│   │       ├── index.astro  # Blog listing
│   │       └── [slug].astro # Blog post detail
│   └── styles/        # Global styles
│       └── global.css       # TailwindCSS imports
└── tailwind.config.js # TailwindCSS configuration
```

## Customization

### Styling

This project uses TailwindCSS for styling. You can customize the design by:

1. Modifying the TailwindCSS configuration in `tailwind.config.js`
2. Adding custom styles in `src/styles/global.css`
3. Updating component styles directly in their respective files

### Content Structure

You can modify the Sanity queries in `src/lib/sanity.js` to change what content is fetched and how it's structured.

## License

MIT
