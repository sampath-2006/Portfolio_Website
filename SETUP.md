# Setup Instructions

## Quick Start Guide

### Step 1: Prerequisites
Ensure you have the following installed:
- Node.js 18+ (Download from [nodejs.org](https://nodejs.org))
- npm/yarn/pnpm (comes with Node.js)
- Git (Download from [git-scm.com](https://git-scm.com))

### Step 2: Clone Repository
```bash
git clone https://github.com/yourusername/Portfolio_Website.git
cd Portfolio_Website
```

### Step 3: Install Dependencies
```bash
npm install
```

### Step 4: Create Supabase Project
1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Click "New Project"
3. Fill in project details
4. Choose a password (save it!)
5. Wait for database initialization

### Step 5: Setup Database
1. In Supabase dashboard, go to SQL Editor
2. Click "New Query"
3. Copy entire content from `database.sql`
4. Paste into SQL editor
5. Click "Run"

### Step 6: Get API Keys
1. In Supabase, go to Settings → API
2. Copy `Project URL` (NEXT_PUBLIC_SUPABASE_URL)
3. Copy `anon key` (NEXT_PUBLIC_SUPABASE_ANON_KEY)
4. Copy `service_role key` (SUPABASE_SERVICE_KEY)

### Step 7: Configure Environment
1. Copy `.env.example` to `.env.local`
2. Fill in all variables:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_KEY=your_service_key

# Portfolio Info
NEXT_PUBLIC_OWNER_NAME=Your Name
NEXT_PUBLIC_OWNER_EMAIL=your@email.com
NEXT_PUBLIC_OWNER_GITHUB=https://github.com/yourusername
NEXT_PUBLIC_OWNER_LINKEDIN=https://linkedin.com/in/yourprofile
NEXT_PUBLIC_OWNER_TWITTER=https://twitter.com/yourhandle

# Site Config
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Step 8: Run Locally
```bash
npm run dev
```
Visit http://localhost:3000

### Step 9: Deploy to Vercel

#### Option 1: Via Web
1. Push code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "Add New..." → "Project"
4. Select your GitHub repo
5. Add environment variables
6. Click "Deploy"

#### Option 2: Via CLI
```bash
npm install -g vercel
vercel login
vercel
```

### Step 10: Add Custom Domain (Optional)
1. In Vercel dashboard, go to project
2. Settings → Domains
3. Add your domain
4. Update DNS records

## Configuration Guide

### Update Portfolio Content

#### 1. Personal Information
Edit `lib/constants.ts`:
```typescript
export const OWNER_NAME = 'Your Name';
export const OWNER_EMAIL = 'your@email.com';
export const OWNER_GITHUB = 'https://github.com/yourusername';
// ...
```

#### 2. Skills
Add to Supabase `skills` table or edit `lib/constants.ts` SKILLS_DATA

#### 3. Projects
Add to Supabase `projects` table:
- title, description, image, technologies, links

#### 4. Experience
Add to Supabase `experiences` table:
- company, position, dates, achievements

#### 5. Education
Edit `AboutSection.tsx` directly

### Customize Colors

#### Option 1: CSS Variables
Edit `styles/globals.css`:
```css
:root {
  --primary: 217 91% 60%;
  --secondary: 262 80% 50%;
  --accent: 190 100% 50%;
  /* ... */
}
```

#### Option 2: Tailwind Config
Edit `tailwind.config.ts` colors

## Development Commands

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type check
npm run type-check
```

## File Editing Checklist

### Customization Checklist
- [ ] Update `.env.local` with your Supabase keys
- [ ] Update `OWNER_NAME`, `OWNER_EMAIL`, etc. in `lib/constants.ts`
- [ ] Edit about section intro in `AboutSection.tsx`
- [ ] Add your projects to Supabase
- [ ] Add your skills to Supabase
- [ ] Add your experience to Supabase
- [ ] Update social media links
- [ ] Customize colors if desired
- [ ] Replace placeholder images
- [ ] Test all sections
- [ ] Run production build
- [ ] Deploy to Vercel

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000
```

### Dependencies Issues
```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules
npm install
```

### Supabase Connection Issues
1. Verify environment variables
2. Check Supabase project is active
3. Verify API keys are correct
4. Check firewall/network settings

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next

# Rebuild
npm run build
```

## Performance Tips

1. **Optimize Images**
   - Use Next.js Image component
   - Compress images before uploading
   - Use WebP format

2. **Code Splitting**
   - Components lazy load automatically
   - Use React.lazy for additional optimization

3. **Caching**
   - Vercel handles CDN caching
   - Configure in vercel.json if needed

4. **Monitoring**
   - Use Vercel Analytics
   - Monitor database performance
   - Check Core Web Vitals

## Security Checklist

- [ ] Don't commit `.env.local` to Git
- [ ] Use `.env.example` for template
- [ ] Set Supabase RLS policies
- [ ] Validate all form inputs
- [ ] Use HTTPS in production
- [ ] Keep dependencies updated
- [ ] Review security in production

## Next Steps

1. Customize all content
2. Add your projects and experience
3. Test on mobile devices
4. Optimize for SEO
5. Set up email notifications (optional)
6. Add analytics (optional)
7. Deploy to production
8. Monitor and maintain

## Support Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [GitHub Discussions](https://github.com/discussions)

## Common Customizations

### Change Primary Color
1. Edit `tailwind.config.ts`
2. Update CSS variables in `globals.css`
3. Test in development
4. Rebuild and deploy

### Add New Section
1. Create component in `components/sections/`
2. Import in `app/page.tsx`
3. Add navigation link in `Navbar.tsx`
4. Update `NAVIGATION_ITEMS` in `constants.ts`

### Connect Email Service
1. Choose provider (SendGrid, Mailgun, etc.)
2. Get API key
3. Add to environment variables
4. Implement in contact API route

## Deployment Checklist

- [ ] All environment variables set
- [ ] Database schema created
- [ ] Images optimized
- [ ] Links verified
- [ ] Mobile responsive tested
- [ ] Performance tested
- [ ] SEO meta tags added
- [ ] Security reviewed
- [ ] Analytics setup (optional)
- [ ] Email notifications working
- [ ] Backup plan in place

Ready to launch! 🚀
