# Deploying to Vercel

This project is ready for deployment to Vercel. Follow these steps:

## Quick Deploy

1. **Push to GitHub** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect the Vite framework
   - Click "Deploy"

## Automatic Configuration

The project includes:
- ✅ `vercel.json` - Build settings and SPA routing
- ✅ `.vercelignore` - Excludes unnecessary files
- ✅ Optimized build command in `package.json`

## Environment Variables

No environment variables are currently required for this project.

## Build Settings (Auto-detected)

- **Framework**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

## Post-Deployment

After deployment:
1. Your site will be live at `https://your-project.vercel.app`
2. Every push to `main` branch will trigger automatic redeployment
3. Preview deployments are created for pull requests

## Custom Domain (Optional)

To add a custom domain:
1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed

## Performance Tips

- Images are optimized during build
- GSAP animations are tree-shaken
- CSS is minified and bundled
- TypeScript is compiled to optimized JavaScript

---

**Need help?** Check the [Vercel documentation](https://vercel.com/docs)
