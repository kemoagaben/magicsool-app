# 🚀 Deployment Guide - Universal Justice Meter

This guide provides step-by-step instructions for deploying the Universal Justice Meter to various hosting platforms.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Building for Production](#building-for-production)
3. [Deployment Options](#deployment-options)
   - [Vercel (Recommended)](#vercel-recommended)
   - [Netlify](#netlify)
   - [GitHub Pages](#github-pages)
   - [Firebase Hosting](#firebase-hosting)
   - [AWS S3 + CloudFront](#aws-s3--cloudfront)
4. [Post-Deployment](#post-deployment)
5. [Troubleshooting](#troubleshooting)

## Prerequisites

Before deploying, ensure you have:

- Node.js (v14 or higher) installed
- npm or yarn package manager
- Git installed and configured
- A hosting account (Vercel, Netlify, etc.)

## Building for Production

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create production build:**
   ```bash
   npm run build
   ```

   This creates an optimized production build in the `build/` directory.

3. **Test the production build locally:**
   ```bash
   npx serve -s build
   ```

   Open `http://localhost:3000` to verify the build works correctly.

## Deployment Options

### Vercel (Recommended)

**Easiest and fastest option with automatic deployments from Git.**

#### Method 1: Web Interface (Easiest)

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New Project"
4. Import `magicsool-app` repository
5. Configure:
   - **Framework Preset**: Create React App
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`
6. Click "Deploy"

Your app will be live at: `https://your-project-name.vercel.app`

#### Method 2: CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. For production deployment:
   ```bash
   vercel --prod
   ```

**Custom Domain:**
- Go to project settings in Vercel dashboard
- Navigate to "Domains"
- Add your custom domain

---

### Netlify

**Great option with continuous deployment and serverless functions.**

#### Method 1: Web Interface

1. Go to [netlify.com](https://netlify.com)
2. Sign in with GitHub
3. Click "Add new site" → "Import an existing project"
4. Choose GitHub and select `magicsool-app`
5. Configure:
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
6. Click "Deploy site"

Your app will be live at: `https://random-name.netlify.app`

#### Method 2: CLI

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Login:
   ```bash
   netlify login
   ```

3. Initialize:
   ```bash
   netlify init
   ```

4. Build and deploy:
   ```bash
   npm run build
   netlify deploy --prod --dir=build
   ```

**Custom Domain:**
- Go to "Domain settings" in Netlify dashboard
- Click "Add custom domain"

---

### GitHub Pages

**Free hosting directly from your GitHub repository.**

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Update `package.json`:
   ```json
   {
     "homepage": "https://kemoagaben.github.io/magicsool-app",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     }
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

4. Enable GitHub Pages:
   - Go to repository Settings → Pages
   - Source: `gh-pages` branch
   - Save

Your app will be live at: `https://kemoagaben.github.io/magicsool-app`

**Custom Domain:**
- Add a `CNAME` file in `public/` directory with your domain
- Configure DNS settings with your domain provider

---

### Firebase Hosting

**Google's hosting solution with great performance.**

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login:
   ```bash
   firebase login
   ```

3. Initialize:
   ```bash
   firebase init hosting
   ```

   Configure:
   - Public directory: `build`
   - Single-page app: `Yes`
   - GitHub integration: `No` (or `Yes` if you want auto-deploy)

4. Build and deploy:
   ```bash
   npm run build
   firebase deploy
   ```

Your app will be live at: `https://your-project.web.app`

---

### AWS S3 + CloudFront

**Enterprise-grade hosting with AWS.**

1. **Create S3 Bucket:**
   ```bash
   aws s3 mb s3://justice-meter
   ```

2. **Build the app:**
   ```bash
   npm run build
   ```

3. **Upload to S3:**
   ```bash
   aws s3 sync build/ s3://justice-meter --delete
   ```

4. **Configure bucket for static hosting:**
   ```bash
   aws s3 website s3://justice-meter --index-document index.html --error-document index.html
   ```

5. **Set bucket policy:**
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [{
       "Sid": "PublicReadGetObject",
       "Effect": "Allow",
       "Principal": "*",
       "Action": "s3:GetObject",
       "Resource": "arn:aws:s3:::justice-meter/*"
     }]
   }
   ```

6. **Create CloudFront distribution** (optional, for CDN):
   - Origin: Your S3 bucket
   - Viewer Protocol Policy: Redirect HTTP to HTTPS
   - Default Root Object: `index.html`

---

## Post-Deployment

### Verify Deployment

1. **Test core functionality:**
   - Submit a test analysis
   - Check all 8 categories display correctly
   - Verify recommendations appear
   - Test file upload (if applicable)

2. **Check responsive design:**
   - Test on mobile devices
   - Test on tablets
   - Test on desktop

3. **Verify performance:**
   - Run Lighthouse audit
   - Check page load times
   - Monitor console for errors

### Set up monitoring (Optional)

- **Google Analytics**: Add tracking code to `public/index.html`
- **Sentry**: For error tracking
- **Uptime monitoring**: Use UptimeRobot or similar

### SEO Optimization

1. Add `robots.txt` in `public/`:
   ```
   User-agent: *
   Allow: /
   Sitemap: https://your-domain.com/sitemap.xml
   ```

2. Generate sitemap (if needed)

3. Submit to search engines:
   - Google Search Console
   - Bing Webmaster Tools

---

## Troubleshooting

### Build Fails

**Issue**: `npm run build` fails with errors

**Solution**:
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Blank Page After Deployment

**Issue**: App shows blank page in production

**Solution**:
1. Check browser console for errors
2. Verify `homepage` in `package.json` is correct
3. Check that `build/` directory has files
4. Ensure routing is configured for SPA

### Routing Issues (404 on refresh)

**Issue**: Page not found when refreshing on routes

**Solution**:
- **Vercel**: Add `vercel.json`:
  ```json
  {
    "rewrites": [{ "source": "/(.*)", "destination": "/" }]
  }
  ```

- **Netlify**: Add `public/_redirects`:
  ```
  /*    /index.html   200
  ```

- **Apache**: Add `.htaccess`:
  ```apache
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
  ```

### Performance Issues

**Solution**:
1. Enable gzip compression
2. Use CDN (CloudFront, Cloudflare)
3. Optimize images
4. Enable caching headers

---

## Environment Variables (if needed)

If you add API integrations later:

1. Create `.env` file (don't commit):
   ```
   REACT_APP_API_KEY=your_key_here
   ```

2. Add to hosting platform:
   - **Vercel**: Project Settings → Environment Variables
   - **Netlify**: Site Settings → Build & deploy → Environment
   - **GitHub Pages**: Use GitHub Secrets

---

## Continuous Deployment

### Automatic Deployments on Push

**Vercel/Netlify:**
- Automatically deploys on push to main branch
- Preview deployments for pull requests

**GitHub Actions** (for other platforms):

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      - name: Install and Build
        run: |
          npm install
          npm run build
      - name: Deploy
        run: |
          # Add your deployment command here
```

---

## Recommended: Vercel Deployment

For the Universal Justice Meter, **Vercel** is recommended because:

✅ Zero configuration needed
✅ Automatic HTTPS
✅ Global CDN
✅ Automatic deployments from Git
✅ Free tier is generous
✅ Great performance
✅ Easy custom domains

**Quick deploy to Vercel:**
```bash
npm install -g vercel
vercel
```

That's it! Your Universal Justice Meter will be live worldwide. 🌍⚖️

---

## Support

For deployment issues:
- Check [GitHub Issues](https://github.com/kemoagaben/magicsool-app/issues)
- Review hosting platform documentation
- Consult the README.md file

**Happy deploying! May justice be accessible to all. ⚖️💚**
