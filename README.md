# Next.js Chrome Extension Starter

A Chrome extension starter built with Next.js.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4

## Preview

![Preview](public/Screen2.jpg)

## Installation

```bash
git clone https://github.com/ibnzUK/next-chrome-starter.git
cd next-chrome-starter
npm install
```

## Usage

### Run locally

```bash
npm run dev
```

Open `http://localhost:3000`.

### Build extension output

```bash
npm run build
```

This command:

1. Runs `next build` with static export output.
2. Runs `node out.js` to rewrite `/_next` paths to `./next` in exported HTML and rename `out/_next` to `out/next`.

### Load in Chrome

1. Open `chrome://extensions`.
2. Enable `Developer mode`.
3. Click `Load unpacked`.
4. Select the `out/` folder.

![Preview](public/Screen1.jpg)

## Project structure

```txt
src/
  app/
  components/
  styles/
public/
  Screen1.jpg
  Screen2.jpg
  icons/
out.js
```

## License

MIT.
