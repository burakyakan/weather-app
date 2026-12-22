# 🌤️ Weather Forecast

A clean, responsive weather forecast application built with vanilla HTML, CSS, and JavaScript. Designed to provide instant real-time weather updates using the Open-Meteo API with persistent local browser storage for your last searched city.

🔗 **Live Site:** [weather.yakan.dev](https://weather.yakan.dev)

![Weather Forecast Preview](./preview.png)

## ✨ Features

- **Real-Time Weather Updates:** Fetches current weather conditions, temperature, apparent ("feels like") temperature, humidity, precipitation, wind speed, and wind direction for any city worldwide.
- **Readable Weather Summaries:** Translates WMO weather codes and wind degree angles into clear, natural English descriptions.
- **Persistent Storage:** Automatically saves your last searched city and country to `localStorage`, displaying it upon your next visit.
- **Input Validation & Error Handling:** Handles empty inputs, whitespace trimming, and invalid location queries with clear user feedback.
- **Responsive Glassmorphism UI:** Features a modern frosted-glass card layout that adapts cleanly across desktop and mobile viewports.
- **Technical SEO & Social Previews:** Configured with semantic HTML, canonical tags, Open Graph metadata, and an XML sitemap for search engine indexing and rich link previews.

## 🛠️ Tech Stack

- **Core:** HTML, CSS, JavaScript
- **APIs:** [Open-Meteo Geocoding &amp; Forecast APIs](https://open-meteo.com/)
- **Icons:** Font Awesome
- **Deployment:** Vercel

## 📁 Project Structure

```text
weather-app/
├── 404.html                  # Custom 404 error page
├── apple-touch-icon.png      # iOS home screen icon
├── favicon.ico               # Application favicon
├── icon-192.png              # PWA icon (192x192)
├── icon-512.png              # PWA icon (512x512)
├── index.html                # Semantic HTML markup
├── LICENSE                   # MIT License
├── og-image.png              # Social media Open Graph preview image
├── preview.png               # A preview image of the app for GitHub
├── README.md                 # Project documentation
├── robots.txt                # Search engine crawler instructions
├── script.js                 # API integration, weather helpers, and DOM logic
├── site.webmanifest          # Web app manifest for PWA support
├── sitemap.xml               # XML sitemap for search engine indexing
├── style.css                 # Responsive glassmorphism styles
└── vercel.json               # Vercel security headers and CSP configuration
```

## 🚀 Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/burakyakan/weather-app.git
   cd weather-app
   ```
2. **Run locally**

Open `index.html` with a local development server (such as VS Code Live Server) or run:

   ```bash
   npx serve .
   ```

## 📄 License

[MIT License](./LICENSE), © 2026 Burak Yakan - [yakan.dev](https://yakan.dev)

## 🌐 Check Out My Other Projects

- **Personal Portfolio** *(Next.js, TypeScript & Tailwind CSS)* · [GitHub](https://github.com/burakyakan/yakan.dev) | [Live Site](https://yakan.dev/)
- **Kanban Board** *(React, TypeScript & Tailwind CSS)* · [GitHub](https://github.com/burakyakan/kanban-board) | [Live Site](https://kanban.yakan.dev/)
- **E-Commerce Storefront** *(React, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/react-ecommerce-app) | [Live Site](https://biraziburada.yakan.dev/)
- **Typing Test** *(HTML, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/typing-test) | [Live Site](https://typingtest.yakan.dev/)
- **Currency Converter** *(HTML, CSS & JavaScript)* · [GitHub](https://github.com/burakyakan/currency-converter-app) | [Live Site](https://currency.yakan.dev/)

## 🤝 Let's Connect

**[yakan.dev](https://yakan.dev)** • **[GitHub](https://github.com/burakyakan)** • **[LinkedIn](https://linkedin.com/in/burakyakan)** • **[burak@yakan.dev](mailto:burak@yakan.dev)**
