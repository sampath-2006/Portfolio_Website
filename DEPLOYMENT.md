# Deployment Guide

## Deploying to Vercel

### Prerequisites
- GitHub account with repository
- Vercel account (free)
- Supabase project set up

### Step-by-Step Deployment

#### 1. Prepare Your Repository
```bash
# Make sure all changes are committed
git add .
git commit -m "Final portfolio setup"
git push origin main
```

#### 2. Deploy via Vercel Web Dashboard

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New..." → "Project"
3. Select "Import Git Repository"
4. Authorize GitHub if needed
5. Select your portfolio repository
6. Click "Import"

#### 3. Configure Environment Variables

In the "Configure Project" step:
1. Click "Environment Variables"
2. Add all variables from your `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL = your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY = your_key
SUPABASE_SERVICE_KEY = your_key
NEXT_PUBLIC_OWNER_NAME = Your Name
NEXT_PUBLIC_OWNER_EMAIL = your@email.com
NEXT_PUBLIC_OWNER_GITHUB = your_github_url
NEXT_PUBLIC_OWNER_LINKEDIN = your_linkedin_url
NEXT_PUBLIC_OWNER_TWITTER = your_twitter_url
NEXT_PUBLIC_SITE_URL = https://yourdomain.com
```

#### 4. Deploy
1. Click "Deploy"
2. Wait for build to complete
3. Your site will be available at `your-project.vercel.app`

### Custom Domain Setup

#### 1. Add Domain to Vercel

1. In Vercel dashboard, go to your project
2. Settings → Domains
3. Enter your domain (e.g., `yourportfolio.com`)
4. Click "Add"

#### 2. Configure DNS

**If domain is on GoDaddy:**
1. Go to GoDaddy domain manager
2. Find DNS settings
3. Update A record:
   - Name: @
   - Type: A
   - Value: 76.76.19.132 (or as per Vercel instructions)
4. Add CNAME record:
   - Name: www
   - Value: cname.vercel-dns.com

**If domain is on another provider:**
- Follow Vercel's instructions shown on domain setup page
- Usually involves updating A record and/or CNAME record

#### 3. Verify Domain
- DNS propagation takes 24-48 hours
- Once verified, your site will serve on the custom domain
- Vercel automatically provisions SSL certificate

### Continuous Deployment

Your site will automatically redeploy when you push to GitHub:

```bash
# Make changes locally
# ... code changes ...

# Commit and push
git add .
git commit -m "Update portfolio"
git push origin main

# Vercel automatically rebuilds and deploys
```

## Production Checklist

### Before Going Live
- [ ] Test all sections on desktop
- [ ] Test responsive design on mobile
- [ ] Test form submissions
- [ ] Verify all links work
- [ ] Check SEO meta tags
- [ ] Optimize images
- [ ] Remove console logs and debugging
- [ ] Test analytics
- [ ] Verify email notifications

### Performance Optimization
- [ ] Enable Vercel Analytics
- [ ] Monitor Core Web Vitals
- [ ] Check build size
- [ ] Verify image optimization
- [ ] Test on slow 3G network

### Security
- [ ] Verify environment variables are set correctly
- [ ] Check Supabase RLS policies
- [ ] Enable HTTPS (automatic on Vercel)
- [ ] Review API routes for vulnerabilities
- [ ] Check CORS settings

## Monitoring & Maintenance

### Enable Vercel Analytics
1. In Vercel dashboard
2. Analytics → Enable Web Analytics
3. View performance metrics

### Monitor Database
1. Go to Supabase dashboard
2. Check database performance
3. Monitor storage usage
4. Check real-time subscriptions

### Setup Error Monitoring
1. Option 1: Use Vercel's built-in error tracking
2. Option 2: Integrate with Sentry

### Regular Backups
```bash
# Export Supabase data regularly
# Via Supabase dashboard: Database → Backups
```

## Troubleshooting Deployment

### Build Fails
**Check:**
1. Node version compatibility
2. Environment variables are set
3. All dependencies are installed
4. No TypeScript errors

**Solution:**
```bash
# Check locally first
npm run type-check
npm run build
```

### Site Shows 404
**Check:**
1. Domain DNS settings
2. Vercel domain configuration
3. Build status in Vercel dashboard

**Solution:**
- Wait for DNS propagation (up to 48 hours)
- Trigger new deployment from Vercel dashboard

### Form Not Working
**Check:**
1. Supabase connection in production
2. Environment variables
3. API route logs

**Solution:**
1. Verify `.env.local` matches Vercel env vars
2. Check Supabase API keys are correct
3. Review function logs in Vercel dashboard

### Slow Performance
**Check:**
1. Image optimization
2. Database queries
3. Network waterfalls

**Solution:**
1. Use Vercel Analytics to identify bottlenecks
2. Optimize largest images
3. Cache strategy review

## Production URLs

After deployment, you'll have:
- Default: `https://your-project.vercel.app`
- Custom Domain: `https://yourdomain.com` (if configured)

## Environment Variables for Production

Make sure these are set in Vercel:
```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_KEY
NEXT_PUBLIC_OWNER_NAME
NEXT_PUBLIC_OWNER_EMAIL
NEXT_PUBLIC_OWNER_GITHUB
NEXT_PUBLIC_OWNER_LINKEDIN
NEXT_PUBLIC_OWNER_TWITTER
NEXT_PUBLIC_SITE_URL
```

## Rollback Deployment

If something goes wrong:

1. Go to Vercel project → Deployments
2. Find the previous successful deployment
3. Click three dots → Redeploy

## Git Workflow for Production

```bash
# Development
git checkout -b feature/new-feature
# ... make changes ...
git add .
git commit -m "Add new feature"

# Review and test locally
npm run dev

# Merge to main
git push origin feature/new-feature
# Create PR and merge on GitHub

# Vercel automatically deploys main branch
```

## SSL Certificate

- Automatically provisioned by Vercel
- Valid for your domain and www subdomain
- Auto-renews

## Rate Limiting

Vercel free tier includes:
- Generous rate limits
- 100 deployments per day
- Unlimited bandwidth

## Database Backups

Set up automatic backups in Supabase:
1. Go to Supabase project
2. Settings → Backups
3. Enable daily backups
4. Keep retention period

## Monitoring Tools

Recommended free tools:
- Vercel Analytics (built-in)
- Supabase Dashboard
- GitHub commit logs
- error tracking (optional)

## Post-Deployment

1. **Submit to search engines:**
   - Google Search Console
   - Bing Webmaster Tools

2. **Setup SSL monitoring:**
   - Vercel handles automatically

3. **Configure analytics:**
   - Google Analytics (optional)
   - Supabase usage stats

4. **Enable notifications:**
   - GitHub email alerts
   - Vercel deployment notifications

## Support

If deployment issues occur:
1. Check Vercel documentation
2. Review build logs
3. Contact Vercel support
4. Check Supabase status page

## Cost Estimation

- **Vercel**: Free tier is sufficient for portfolio
- **Supabase**: Free tier supports portfolio well
  - 500MB storage
  - Real-time included
  - Generous rate limits

For more users, consider upgrading Supabase plan.

---

Your portfolio is now live! 🎉
