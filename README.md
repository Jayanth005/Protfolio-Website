# Gamified Portfolio Website

A modern, RPG-themed portfolio website built with React, Vite, TypeScript, TailwindCSS v4, and Framer Motion.

## Features

- 🎮 **Gamified UI**: Player Card Hero, XP Bar, Quest Log, Inventory, and Level Cards.
- 🚀 **High Performance**: Built with Vite and optimized assets.
- 🎨 **Animations**: Smooth transitions using Framer Motion.
- 📱 **Responsive**: Fully responsive design for all devices.

## Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Run development server**:
    ```bash
    npm run dev
    ```

3.  **Build for production**:
    ```bash
    npm run build
    ```

## Customization

-   **Content**: Edit `src/data/resume.ts` to update profile information.
-   **Styles**: modify `src/index.css` for theme colors and Tailwind configuration.

## Deployment & Security

This project includes a `netlify.toml` for easy deployment on Netlify with built-in security headers.

### Netlify Deployment

1.  Push your code to GitHub.
2.  Log in to Netlify and "Add new site" > "Import an existing project".
3.  Connect your GitHub repository.
4.  Deploy!

### Enabling HTTPS (SSL)

Netlify automatically provisions Let's Encrypt certificates for your custom domains.

1.  **Custom Domain**: Go to **Site settings > Domain management > Domains** and add your custom domain.
2.  **DNS Configuration**: Update your DNS records (CNAME/A record) as instructed by Netlify.
3.  **Verify SSL**: Netlify will automatically attempt to provision a certificate. You can verify this in **Site settings > Domain management > HTTPS**.
    -   Ensure "Force TLS connections" is enabled (this project also enforces it via `netlify.toml`).

### Security Headers
The `netlify.toml` file automatically configures:
-   **Strict-Transport-Security (HSTS)**: Forces browsers to use HTTPS.
-   **X-Content-Type-Options**: Prevents MIME-sniffing.
-   **X-Frame-Options**: Prevents clickjacking.
-   **Permissions-Policy**: Restricts access to device features (camera, mic, etc.).
