# Spiritist World Association Website

A responsive, single-page nonprofit website with five PayPal monthly subscription options.

## Files

- `index.html` — website structure and content
- `style.css` — visual design and responsive layout
- `script.js` — navigation, animations, and PayPal subscription buttons
- `assets/logo.png` — organization logo

## Donation levels

- Little Seed — $20/month
- Root of Goodness — $50/month
- Tree of Light — $100/month
- Garden of Love — $300/month
- Divine Earth — $3,000/month

## Preview locally

Open `index.html` in a web browser.

For the most accurate PayPal testing, serve the folder from a local web server instead of opening it directly as a file.

With Python installed:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Publish

This static website can be uploaded to most hosting services, including:

- GitHub Pages
- Netlify
- Cloudflare Pages
- Traditional cPanel hosting

Upload the full folder while preserving the file structure.

## Important PayPal note

The page uses live PayPal subscription plan IDs and the live PayPal client ID supplied for this project. Before publishing, verify that:

1. Each plan amount matches the label shown on the website.
2. Each subscription plan is active.
3. Your PayPal business account information is correct.
4. You have tested each button with an appropriate test or live transaction.

## Editing the text

Open `index.html` in a text editor such as Visual Studio Code. The major sections are clearly labeled by their HTML section IDs:

- `about`
- `impact`
- `mission`
- `donate`
