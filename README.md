# ALTITANS - SEBI Registered Research Analyst Website

**Production-ready, SEBI-compliant Research Analyst website**

## 🎯 Project Overview

ALTITANS is a professional website for SEBI Registered Research Analyst **Sahib Singh Hora** (Registration: INH0000XXXXX). The platform provides independent equity, options, and thematic research built on disciplined analysis and regulatory compliance.

## 📋 Website Features

### Complete Pages (10 Pages)
1. **Home** - Hero section, services overview, compliance notices
2. **About** - Company information, registered office, contact details
3. **Services** - Comprehensive list of research services
4. **Research Philosophy** - Risk-first approach and methodology
5. **Research Reports** - Sample reports with mandatory disclosures
6. **Fees & Subscription** - Transparent pricing structure
7. **Disclosures & Compliance** - Full regulatory disclosures
8. **Grievance Redressal** - Complaint handling process
9. **Privacy Policy** - Data protection and usage policy
10. **Contact** - Working contact form with MongoDB storage

## 🎨 Design Features

- **Premium Financial Color Scheme**
  - Deep navy background (#0A1628)
  - Royal blue accents (#1E3A8A)
  - Gold highlights (#D4AF37)
  
- **Professional & Institutional Design**
  - Conservative financial tone
  - Minimal animations
  - Clean typography
  - Fully responsive (mobile, tablet, desktop)

- **SEBI Compliance**
  - No trading dashboard
  - No live price widgets
  - No guaranteed return claims
  - Proper risk disclaimers throughout

## 🛠 Tech Stack

- **Frontend:** Next.js 14 (App Router), React 18
- **Styling:** Tailwind CSS, shadcn/ui components
- **Backend:** Next.js API Routes
- **Database:** MongoDB
- **Language:** JavaScript (ES6+)

## 📁 Project Structure

```
/app/
├── app/
│   ├── api/
│   │   └── [[...path]]/
│   │       └── route.js          # Backend API endpoints
│   ├── page.js                   # Main application (all 10 pages)
│   ├── layout.js                 # Root layout with SEO metadata
│   └── globals.css               # Global styles
├── components/ui/                # shadcn/ui components
├── lib/                          # Utility functions
├── .env                          # Environment variables
├── package.json                  # Dependencies
└── README.md                     # This file
```

## 🚀 Local Development

### Prerequisites
- Node.js 18+ 
- MongoDB running on localhost:27017
- Yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:
```bash
cd /app
yarn install
```

3. Configure environment variables in `.env`:
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=altitans_db
NEXT_PUBLIC_BASE_URL=https://altitans.com
CORS_ORIGINS=*
```

4. Start development server:
```bash
yarn dev
```

5. Open browser: `http://localhost:3000`

## 🌐 Production Deployment

### Environment Setup

Your website is currently running at:
**https://regulatory-vault-1.preview.emergentagent.com**

To deploy to your domain (altitans.com), you have several hosting options:

### Option 1: Vercel (Recommended - Easiest)

1. **Sign up at Vercel**
   - Visit: https://vercel.com
   - Sign up with GitHub, GitLab, or Bitbucket

2. **Connect Repository**
   - Import your project repository
   - Vercel will auto-detect Next.js

3. **Configure Environment Variables**
   ```
   MONGO_URL=your_mongodb_connection_string
   DB_NAME=altitans_db
   NEXT_PUBLIC_BASE_URL=https://altitans.com
   ```

4. **Add MongoDB Atlas** (Free tier available)
   - Sign up: https://www.mongodb.com/cloud/atlas
   - Create free cluster
   - Get connection string
   - Add to Vercel environment variables

5. **Connect Custom Domain**
   - Go to Vercel project settings
   - Add domain: altitans.com
   - Update your domain's DNS settings:
     - Add CNAME record: `www` → `cname.vercel-dns.com`
     - Add A record: `@` → Vercel IP (provided by Vercel)

6. **Deploy**
   - Click "Deploy" in Vercel
   - Wait 2-3 minutes
   - Your site will be live at altitans.com

**Estimated Time:** 15-20 minutes
**Cost:** Free (Vercel Free tier + MongoDB Free tier)

---

### Option 2: Netlify

1. Sign up at https://netlify.com
2. Connect repository
3. Build settings:
   - Build command: `yarn build`
   - Publish directory: `.next`
4. Add environment variables
5. Connect domain altitans.com
6. Deploy

---

### Option 3: DigitalOcean App Platform

1. Sign up at https://www.digitalocean.com
2. Create new app from repository
3. Configure environment variables
4. Add MongoDB managed database
5. Connect domain
6. Deploy

**Cost:** ~$5-12/month

---

### Option 4: Traditional VPS (More Technical)

If you want full control:

1. **Get VPS Server**
   - DigitalOcean, Linode, or AWS EC2
   - Ubuntu 22.04 recommended

2. **Install Requirements**
```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB
sudo apt-get install -y mongodb

# Install PM2 (process manager)
sudo npm install -g pm2
```

3. **Deploy Application**
```bash
# Clone your code
git clone your-repo-url
cd your-repo

# Install dependencies
yarn install

# Build for production
yarn build

# Start with PM2
pm2 start yarn --name "altitans" -- start
pm2 save
pm2 startup
```

4. **Setup Nginx**
```bash
sudo apt-get install nginx

# Configure reverse proxy
sudo nano /etc/nginx/sites-available/altitans
```

Add:
```nginx
server {
    listen 80;
    server_name altitans.com www.altitans.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/altitans /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

5. **Setup SSL with Let's Encrypt**
```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d altitans.com -d www.altitans.com
```

6. **Point Domain DNS**
   - In your domain registrar (GoDaddy, Namecheap, etc.)
   - Add A record: `@` → Your VPS IP
   - Add A record: `www` → Your VPS IP

**Estimated Time:** 1-2 hours (if technical)
**Cost:** ~$5-10/month for VPS

---

## 🔧 API Endpoints

### Backend API

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/` | GET | Health check |
| `/api/contact` | POST | Submit contact form |
| `/api/contact` | GET | Retrieve submissions (admin) |

### Contact Form API

**POST /api/contact**

Request:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Interested in research services"
}
```

Response:
```json
{
  "success": true,
  "message": "Thank you for your inquiry. We will respond within 7 working days.",
  "submissionId": "uuid-here"
}
```

## 📧 Email Integration (Future Enhancement)

Currently, contact form submissions are stored in MongoDB. To add email notifications:

1. Choose email service: Resend (recommended) or SendGrid
2. Get API key from provider
3. Install package: `yarn add resend` or `yarn add @sendgrid/mail`
4. Update `/app/app/api/[[...path]]/route.js` to send emails
5. Add API key to environment variables

## ✅ Backend Testing

Backend API has been tested and verified:
- ✅ Contact form submission working
- ✅ Data validation working
- ✅ MongoDB storage working
- ✅ Error handling working

Test file available at: `/app/backend_test.py`

## 📱 Responsive Design

Website is fully responsive:
- ✅ Desktop (1920px+)
- ✅ Laptop (1024px-1919px)
- ✅ Tablet (768px-1023px)
- ✅ Mobile (320px-767px)

## 🔒 SEBI Compliance Checklist

- ✅ Registration details displayed (INH0000XXXXX)
- ✅ Registered office address shown
- ✅ Contact details provided
- ✅ Grievance redressal process documented
- ✅ Risk disclaimers on every page
- ✅ No guaranteed returns claims
- ✅ Conflict of interest disclosures
- ✅ Fee structure transparency
- ✅ No advisory language used
- ✅ No portfolio management claims
- ✅ Professional, conservative tone throughout

## 🎯 SEO Optimization

- ✅ Meta tags configured
- ✅ Open Graph metadata
- ✅ Canonical URLs
- ✅ Semantic HTML
- ✅ Accessibility standards
- ✅ Mobile-friendly

## 📞 Support & Contact

**ALTITANS Contact Information:**
- Email: info@altitans.com
- Grievance Email: sahib13singh13@gmail.com
- Phone: +91-9098887210
- Working Hours: 9 AM - 7 PM (Mon-Fri)

**Registered Office:**
86/2 Opposite Ice Factory
Prem Nagar, Madan Mahal
Jabalpur, Madhya Pradesh
India – 482001

## 📄 License

© 2026 ALTITANS. All rights reserved.

---

## 🚀 Quick Start Guide (For Non-Technical Users)

### Easiest Deployment Method: Vercel

1. **Create Vercel Account** (Free)
   - Go to https://vercel.com/signup
   - Sign up with email

2. **Get MongoDB Database** (Free)
   - Go to https://www.mongodb.com/cloud/atlas/register
   - Create free account
   - Create free cluster (M0 Sandbox - Free Forever)
   - Click "Connect" → "Connect your application"
   - Copy connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

3. **Upload Your Code to GitHub** (Free)
   - Create account at https://github.com
   - Create new repository
   - Upload all files from /app folder

4. **Deploy to Vercel**
   - In Vercel, click "Import Project"
   - Connect GitHub and select your repository
   - Add environment variables:
     - `MONGO_URL` = Your MongoDB connection string
     - `DB_NAME` = `altitans_db`
     - `NEXT_PUBLIC_BASE_URL` = `https://altitans.com`
   - Click "Deploy"
   - Wait 2 minutes

5. **Connect Domain**
   - In Vercel project, go to "Settings" → "Domains"
   - Add `altitans.com`
   - Vercel will show you DNS settings
   - Go to your domain registrar (where you bought altitans.com)
   - Update DNS settings as shown by Vercel
   - Wait 24-48 hours for DNS propagation

**Total Cost: $0 (completely free)**
**Time Required: 30 minutes**
**Technical Skill Required: Minimal**

---

## 📚 Additional Resources

- Next.js Documentation: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- shadcn/ui: https://ui.shadcn.com
- MongoDB Atlas: https://docs.atlas.mongodb.com
- Vercel Deployment: https://vercel.com/docs

---

Built with ❤️ for SEBI compliance and professional research services.
