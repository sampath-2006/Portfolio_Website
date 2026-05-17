# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Install & Setup (2 minutes)
```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Fill in your Supabase keys
nano .env.local
```

### 2. Start Development (1 minute)
```bash
npm run dev
# Open http://localhost:3000
```

### 3. Customize (2 minutes)
Edit `lib/constants.ts`:
```typescript
export const OWNER_NAME = 'Your Name';
export const OWNER_EMAIL = 'your@email.com';
// ... update other fields
```

## 📋 What to Do First

### Essential Setup
- [ ] Get Supabase API keys
- [ ] Fill `.env.local`
- [ ] Update `lib/constants.ts` with your info
- [ ] Run `npm run dev`

### Content to Add
- [ ] Update hero section (optional - already has content)
- [ ] Add your projects to Supabase
- [ ] Add your skills
- [ ] Add your experience

### Before Deployment
- [ ] Test all pages work
- [ ] Test on mobile
- [ ] Test forms
- [ ] Push to GitHub
- [ ] Deploy to Vercel

## 🎨 Key Files to Edit

1. **Your Information**: `lib/constants.ts`
2. **Text Content**: Each component file in `components/sections/`
3. **Colors**: `tailwind.config.ts` or `styles/globals.css`
4. **Database**: Upload data to Supabase tables

## 📚 Documentation Files

- `README.md` - Full documentation
- `SETUP.md` - Detailed setup instructions
- `DEPLOYMENT.md` - Deployment guide

## 🔑 Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
SUPABASE_SERVICE_KEY=your_key
NEXT_PUBLIC_OWNER_NAME=Your Name
NEXT_PUBLIC_OWNER_EMAIL=your@email.com
NEXT_PUBLIC_OWNER_GITHUB=github_url
NEXT_PUBLIC_OWNER_LINKEDIN=linkedin_url
NEXT_PUBLIC_OWNER_TWITTER=twitter_url
```

## 💡 Tips

- Run `npm run build` to check for errors before deployment
- Use Vercel for free hosting
- Use Supabase free tier for database
- Most customization is in `lib/constants.ts` and `components/`

## 🆘 Need Help?

1. Check `README.md` troubleshooting section
2. Review `SETUP.md` for detailed steps
3. Check component files for inline comments
4. Read documentation links in README

## ✅ Pre-Launch Checklist

- [ ] All env variables set
- [ ] Local development working
- [ ] All sections look good
- [ ] Forms submit successfully
- [ ] Mobile responsive
- [ ] No console errors
- [ ] GitHub repository ready
- [ ] Vercel account created

## 🎯 Common Customizations

### Change Hero Text
Edit `components/sections/HeroSection.tsx`

### Add Projects
Insert into Supabase `projects` table

### Update Skills
Edit `lib/constants.ts` SKILLS_DATA or Supabase

### Modify Colors
Edit `tailwind.config.ts` or `styles/globals.css`

## 📱 Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm start        # Run production build
npm run lint     # Check code style
npm run type-check  # TypeScript check
```

## 🌐 Deployment

```bash
# Push to GitHub
git push origin main

# Go to Vercel, connect GitHub repo
# Add environment variables
# Click Deploy
```

Done! Your portfolio is live! 🎉
