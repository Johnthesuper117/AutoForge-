# Handyday

Handyday is a free collection of small browser tools for everyday work. Tool inputs and uploaded images are processed locally in your browser.

## Run locally

Requires Node.js 20.9 or newer.

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Create a static production site in `out/` with `npm run build`, or run the focused utility tests with `npm test`.

## Tools

- JSON Formatter
- Password Generator
- Word Counter
- Image Resizer
- Unit Converter

The tool list in `src/lib/tools.mjs` drives the home page and `/tools` directory. The static export can be hosted without an application server.
