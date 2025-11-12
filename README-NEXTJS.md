# Clarity Book - Next.js Edition

_Clarity of Mind_ is both an introductory as well as a reference book for the
Clarity smart contract language. This is the Next.js version of the book, providing
a modern, fast, and interactive reading experience.

## Features

- 🚀 Built with Next.js 15 and React 19
- 📱 Fully responsive design with mobile navigation
- 🎨 Styled with Tailwind CSS
- 📝 MDX support for rich content
- 🎮 Interactive Clarity playground
- 🔍 Full-text search (coming soon)
- 🌙 Dark mode support
- ⚡ Static site generation for optimal performance

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone this repository:
```bash
git clone https://github.com/clarity-lang/book.git
cd book
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

To create a production build:

```bash
npm run build
```

This will generate a static export in the `out` directory that can be deployed to any static hosting service.

## Project Structure

```
book/
├── app/                    # Next.js app directory
│   ├── [slug]/            # Dynamic routes for chapters
│   ├── playground/        # Clarity playground page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Sidebar.tsx        # Navigation sidebar
│   └── Header.tsx         # Header with search
├── src/                   # Markdown content
│   ├── ch*.md            # Chapter files
│   ├── SUMMARY.md        # Table of contents
│   └── assets/           # Images and assets
├── public/               # Static files
└── next.config.mjs       # Next.js configuration
```

## Content Structure

All book content is written in Markdown and stored in the `src/` directory. Each chapter is a separate `.md` file with a consistent naming convention:

- `ch00-00-introduction.md` - Introduction chapter
- `ch01-00-getting-started.md` - Main section
- `ch01-01-installing-tools.md` - Subsection
- etc.

## Deployment

The site can be deployed to various platforms:

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the 'out' directory
```

### GitHub Pages
```bash
npm run build
# Deploy the 'out' directory to gh-pages branch
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

Creative Commons Attribution Share Alike 4.0 International. Any code is licensed
under MIT.

## Migration Notes

This project has been migrated from a custom static site generator to Next.js 15. The migration includes:

- ✅ All markdown content preserved
- ✅ Next.js App Router with TypeScript
- ✅ Responsive navigation and layout
- ✅ Interactive playground page
- ✅ Static site generation support
- ✅ Modern styling with Tailwind CSS
- ⏳ Search functionality (to be implemented)
- ⏳ REPL integration (to be fully implemented)

## Development

### Adding New Chapters

1. Create a new `.md` file in the `src/` directory
2. Follow the naming convention: `chXX-YY-title.md`
3. Add the chapter to the `chapters` array in `components/Sidebar.tsx`
4. Add the slug to the `allChapters` array in `app/[slug]/page.tsx`

### Customizing Styles

The project uses Tailwind CSS. Modify `tailwind.config.ts` for theme customization and `app/globals.css` for global styles.

## Acknowledgments

- Original author: Marvin Janssen
- Built for the Clarity smart contract language
- Maintained by the Clarity community
