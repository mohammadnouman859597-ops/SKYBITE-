# SKYBITE 2040

A futuristic food-delivery website concept set in the year 2040. Customers can browse a menu, add dishes to a shopping bag, place a demo order, and watch a simulated autonomous-drone delivery journey.

## Features

- Responsive futuristic landing page
- Food menu with category filters and search
- Add-to-cart and quantity controls
- INR price display
- Demo checkout and order confirmation
- Animated delivery progress simulation
- Mobile navigation and shopping-cart drawer

## Built with

- HTML5
- CSS3
- Vanilla JavaScript

## Project structure

```text
SKYBITE-2040/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── images/
```

## Run locally

1. Download or clone this repository.
2. Open the `SKYBITE-2040` folder in VS Code.
3. Open `index.html` in a browser, or use the **Live Server** extension in VS Code.

No build command or package installation is required.

## Deploy on Vercel

1. Create a GitHub repository named `skybite-2040`.
2. Upload `index.html`, `style.css`, `script.js`, `README.md`, and the `assets` folder.
3. Sign in to [Vercel](https://vercel.com/) with GitHub.
4. Select **Add New → Project** and import your `skybite-2040` repository.
5. Keep the framework preset as **Other**.
6. Leave the build command and output directory empty (this is a static HTML project).
7. Click **Deploy**.

Vercel will provide a public URL. Future pushes to the connected GitHub branch can trigger new deployments automatically.

## Demo limitations

This is a front-end competition prototype. The checkout does not collect payment or send orders to a restaurant. Drone movement and delivery status are simulated in the browser; they are not connected to real drones, GPS, weather services, or a dispatch system. Real customer accounts, secure payments, live tracking, restaurant integrations, and actual drone operations would need a backend, appropriate APIs, and safety/regulatory approvals.

## Customisation

- Edit the `products` array near the top of `script.js` to change menu items, prices, descriptions, and image URLs.
- Change colours and layout in `style.css`.
- Update page content in `index.html`.

## Credits

Food photographs are loaded from Unsplash image URLs. Google Fonts are used for the Space Grotesk and DM Sans typefaces. An internet connection is needed for these remote assets.
