# AI Engineer Portfolio Website

A premium, full-stack AI Engineer portfolio website built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, and Supabase.

## 🎨 Features

### Design & UX
- ✨ Dark futuristic AI theme with glassmorphism
- 🎯 Smooth gradients and modern typography
- 🏎️ Optimized animations with Framer Motion
- 📱 Mobile-first responsive design
- ♿ Accessible components (WCAG compliant)
- 🌙 Dark/Light mode toggle

### Pages & Sections
1. **Hero Section**
   - Animated typing effect for roles
   - Profile showcase with floating badges
   - CTA buttons for resume, GitHub, LinkedIn

2. **About Section**
   - Personal introduction
   - Education & certifications
   - Highlights of expertise areas
   - Current interests in AI/ML

3. **Skills Section**
   - Animated skill cards by category
   - 7 skill categories with proficiency tracking
   - Individual skill level indicators
   - Certifications display

4. **Projects Section**
   - Featured project showcase
   - Filterable by category
   - Project detail modals
   - Technology stack display
   - GitHub and live demo links

5. **Experience Section**
   - Timeline of professional experience
   - Current role highlighting
   - Key achievements for each role
   - Technologies used

6. **Contact Section**
   - Contact form with validation
   - Contact information display
   - Social media links
   - Supabase database integration

### Technical Features
- ✅ Server-side rendering (SSR)
- ✅ Static generation (SSG) for optimal performance
- ✅ API routes for form submission
- ✅ Environment variable management
- ✅ SEO optimized with meta tags
- ✅ Production-ready code
- ✅ Error handling & validation
- ✅ Reusable components
- ✅ Clean folder structure

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm
- Git
- Supabase account (free)
- GitHub account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/portfolio_website.git
   cd Portfolio_Website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Setup Supabase**
   - Go to [Supabase](https://supabase.com) and create a new project
   - Get your `Project URL` and `Anon Key` from project settings
   - Copy `database.sql` content and run it in Supabase SQL Editor to create tables
   - Get your `Service Role Key` from settings

4. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```

5. **Update `.env.local`**
   ```env
   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_KEY=your_service_key

   # Portfolio Information
   NEXT_PUBLIC_OWNER_NAME=Your Name
   NEXT_PUBLIC_OWNER_EMAIL=your@email.com
   NEXT_PUBLIC_OWNER_GITHUB=https://github.com/yourusername
   NEXT_PUBLIC_OWNER_LINKEDIN=https://linkedin.com/in/yourprofile
   ```

6. **Run development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
Portfolio_Website/
├── app/
│   ├── api/
│   │   ├── contact/          # Contact form endpoint
│   │   ├── projects/         # Projects API
│   │   ├── blogs/            # Blogs API
│   │   └── auth/             # Authentication
│   ├── admin/                # Admin dashboard
│   ├── dashboard/            # User dashboard
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/
│   ├── sections/             # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   └── ContactSection.tsx
│   ├── common/               # Reusable components
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── ui/                   # UI components
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Badge.tsx
│       ├── Input.tsx
│       ├── Textarea.tsx
│       └── Modal.tsx
├── context/
│   └── ThemeContext.tsx      # Dark/light mode
├── hooks/
│   └── useCustom.ts          # Custom hooks
├── lib/
│   ├── supabase.ts           # Supabase client
│   ├── utils.ts              # Utility functions
│   └── constants.ts          # App constants
├── styles/
│   └── globals.css           # Global styles
├── types/
│   └── index.ts              # TypeScript types
├── public/
│   └── images/               # Static images
├── database.sql              # Database schema
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── .env.local
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Form Handling**: React Hook Form
- **Validation**: Zod
- **Toast Notifications**: React Hot Toast

### Backend
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Real-time**: Supabase Real-time
- **API Routes**: Next.js API Routes

### DevOps & Deployment
- **Deployment**: Vercel
- **Version Control**: Git/GitHub
- **Container**: Docker
- **Linting**: ESLint
- **Type Checking**: TypeScript

## 🎯 Customization

### Update Portfolio Information
Edit `lib/constants.ts` to update your portfolio details:

```typescript
export const OWNER_NAME = 'Your Name';
export const OWNER_EMAIL = 'your@email.com';
export const OWNER_GITHUB = 'https://github.com/yourusername';
// ... more settings
```

### Modify Sections
Each section is a separate component in `components/sections/`. Edit them to customize content.

### Add Projects
1. Go to Supabase dashboard
2. Insert data into `projects` table
3. Projects will automatically appear on the website

### Customize Colors
Edit `styles/globals.css` or `tailwind.config.ts` to change the color scheme.

## 📝 Database Schema

### Projects Table
```sql
- id (UUID)
- title (VARCHAR)
- description (TEXT)
- technologies (JSONB)
- github (VARCHAR)
- demo (VARCHAR)
- featured (BOOLEAN)
- category (VARCHAR)
- created_at (TIMESTAMP)
```

### Blogs Table
```sql
- id (UUID)
- title (VARCHAR)
- slug (VARCHAR)
- content (TEXT)
- author (VARCHAR)
- tags (JSONB)
- published (BOOLEAN)
- views (INT)
- created_at (TIMESTAMP)
```

### Contact Messages Table
```sql
- id (UUID)
- name (VARCHAR)
- email (VARCHAR)
- subject (VARCHAR)
- message (TEXT)
- read (BOOLEAN)
- created_at (TIMESTAMP)
```

## 🚢 Deployment

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [Vercel](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Import the project

3. **Set Environment Variables**
   - In Vercel dashboard, go to Settings → Environment Variables
   - Add all variables from `.env.local`

4. **Deploy**
   - Click "Deploy"
   - Your site will be live on Vercel's domain

### Custom Domain
1. Go to Vercel project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records according to Vercel's instructions

## 📊 Performance Optimizations

- ✅ Image optimization with Next.js Image component
- ✅ Code splitting and lazy loading
- ✅ CSS minification via Tailwind
- ✅ JavaScript minification
- ✅ Caching strategies
- ✅ CDN distribution via Vercel

## 🔐 Security Considerations

- ✅ Environment variables protected
- ✅ Supabase RLS (Row Level Security) enabled
- ✅ Input validation on forms
- ✅ CORS configured
- ✅ SQL injection prevention via Supabase
- ✅ XSS protection

## 🐛 Troubleshooting

### Issue: Supabase connection error
**Solution**: Verify your environment variables are correct and your Supabase project is active.

### Issue: Styles not loading
**Solution**: Run `npm run build` and check for Tailwind configuration issues.

### Issue: Forms not submitting
**Solution**: Check browser console for errors and verify API endpoint is accessible.

## 📚 Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Supabase Docs](https://supabase.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Feel free to fork this project and submit pull requests.

## 💬 Support

For issues and questions:
1. Check the troubleshooting section
2. Open an issue on GitHub
3. Contact via email

## 📈 Future Enhancements

- [ ] Blog section with markdown support
- [ ] AI Chatbot using OpenAI
- [ ] Admin dashboard for content management
- [ ] Newsletter subscription
- [ ] Analytics integration
- [ ] Search functionality
- [ ] Social media feed integration
- [ ] Performance metrics dashboard

## 👨‍💻 Author

**Sampath Kumar**
- GitHub: [@sampath-2006](https://github.com/sampath-2006)
- Portfolio: [Your Portfolio URL]

---

Made with ❤️ and powered by AI 🚀
