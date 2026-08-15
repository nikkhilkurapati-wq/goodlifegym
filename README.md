# Good Life Fitness Motera — Website

A premium, cinematic one-page website for **Good Life Fitness Motera**, Ahmedabad.

## Run it

```bash
npm install
npm start
```

Then open **http://localhost:3000**.

## Stack

- Node.js + Express (static file server, `server.js`)
- Vanilla HTML5 / CSS3 / JavaScript
- GSAP + ScrollTrigger for the loader, hero reveal, scroll reveals, parallax and counters
- Google Fonts: Bebas Neue (display) + Manrope (body)
- Lightweight custom lightbox and testimonial carousel (no extra JS deps)

## Structure

```
good-life-fitness/
├── package.json
├── server.js
├── README.md
└── public/
    ├── index.html
    ├── css/style.css
    ├── js/main.js
    └── images/
        ├── good-life-logo.jpg   (illuminated interior signage)
        ├── gym-floor.jpg        (main training floor — hero)
        ├── gym-floor-wide.jpg   (wide training floor shot)
        ├── exterior.jpg         (Gym Lounge building exterior)
        ├── cardio-area.jpg      (cardio / functional training area)
        └── training.jpg         (member training photograph)
```

## Notes

- All business information (address, phone, rating, reviews) comes directly from
  the brief — nothing was invented (no prices, hours, trainer names, or extra reviews).
- The map and "Get Directions" link point to the exact provided address.
- "Call Now" uses `tel:09909980971` and works on mobile.
- Custom cursor is desktop-only and automatically disabled on touch devices.
- Respects `prefers-reduced-motion`.
