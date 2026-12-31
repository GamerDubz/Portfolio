# Ubaid Desai — Portfolio

Use a patched Node.js runtime matching package.json engines (Node 24.22.1 or later in the 24.x line). npm package updates do not update Node itself.

Personal portfolio site, built with Next.js (static export) and deployed to
GitHub Pages at https://gamerdubz.github.io.

## Development

```bash
npm install
npm run dev
```

## Testing

```bash
npm run test
```

## Build

```bash
npm run build
```

## Portfolio content

The pixel landscape and Studio screenshot come from IRUI. The font and IRUI licenses ship in public/. The GitHub total sums lib/content/contributions.json. To refresh it, paginate GitHub search for `author:GamerDubz is:pr is:merged is:public`, exclude GamerDubz and QromaDigital, and keep one merged PR and the current star count per distinct repository. Update the snapshot date in app/page.tsx with the data.
