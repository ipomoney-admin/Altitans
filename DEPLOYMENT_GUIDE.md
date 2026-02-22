# 🚀 ALTITANS Deployment Guide

## For Non-Technical Users (Recommended)

This guide will help you deploy your ALTITANS website to your domain **altitans.com** without needing any coding knowledge.

---

## ✅ Pre-Deployment Checklist

Before deploying, ensure you have:

- [ ] Domain name: **altitans.com** (already purchased ✅)
- [ ] Access to domain registrar account (where you bought the domain)
- [ ] Email access for verification
- [ ] 30-60 minutes of time

---

## 🎯 Recommended Deployment: Vercel + MongoDB Atlas (100% Free)

### Step 1: Create MongoDB Database (10 minutes)

Your website needs a database to store contact form submissions.

1. **Go to MongoDB Atlas**
   - Visit: https://www.mongodb.com/cloud/atlas/register
   - Click "Try Free"

2. **Sign Up**
   - Use your email: info@altitans.com
   - Create password
   - Verify email

3. **Create Cluster**
   - Choose: "M0 Sandbox" (Free Forever)
   - Cloud Provider: AWS
   - Region: Mumbai (asia-south1) [closest to India]
   - Cluster Name: "altitans-cluster"
   - Click "Create"

4. **Setup Database Access**
   - Left menu → "Database Access"
   - Click "Add New Database User"
   - Username: `altitans_admin`
   - Password: Generate secure password (SAVE THIS!)
   - User Privileges: "Read and Write to any database"
   - Click "Add User"

5. **Setup Network Access**
   - Left menu → "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (enter 0.0.0.0/0)
   - Click "Confirm"

6. **Get Connection String**
   - Left menu → "Database"
   - Click "Connect" button
   - Choose "Connect your application"
   - Copy the connection string (looks like):
   ```
   mongodb+srv://altitans_admin:<password>@altitans-cluster.xxxxx.mongodb.net/
   ```
   - Replace `<password>` with the password you saved earlier
   - Save this complete string (you'll need it later)

✅ **MongoDB Setup Complete!**

---

### Step 2: Create Vercel Account (5 minutes)

Vercel will host your website for free.

1. **Go to Vercel**
   - Visit: https://vercel.com/signup
   - Sign up with Email (use: info@altitans.com)

2. **Verify Email**
   - Check your inbox
   - Click verification link

3. **Complete Profile**
   - Name: Sahib Singh Hora
   - Purpose: Personal/Business
   - Click "Continue"

✅ **Vercel Account Created!**

---

### Step 3: Upload Code to GitHub (15 minutes)

1. **Create GitHub Account**
   - Visit: https://github.com/signup
   - Email: info@altitans.com
   - Create username: `altitans-research`
   - Create password

2. **Create New Repository**
   - Click "+" icon (top right)
   - Select "New repository"
   - Repository name: `altitans-website`
   - Description: "SEBI Registered Research Analyst Website"
   - Make it: **Private** (important for security)
   - Click "Create repository"

3. **Upload Files**
   
   **Option A: Using GitHub Web Interface (Easiest)**
   - Click "uploading an existing file"
   - Drag and drop ALL files from your /app folder:
     - `app/` folder (entire folder)
     - `components/` folder
     - `lib/` folder
     - `package.json`
     - `tailwind.config.js`
     - `postcss.config.js`
     - `.env` (DO NOT upload this - see note below)
     - `README.md`
   
   **⚠️ IMPORTANT: DO NOT UPLOAD .env file to GitHub!**
   
   - Click "Commit changes"

   **Option B: Using GitHub Desktop (If comfortable with apps)**
   - Download GitHub Desktop: https://desktop.github.com
   - Clone your repository
   - Copy all files to the folder
   - Commit and push

✅ **Code Uploaded to GitHub!**

---

### Step 4: Deploy to Vercel (10 minutes)

1. **Import Project**
   - Go to https://vercel.com
   - Click "Add New" → "Project"
   - Click "Import Git Repository"
   - Connect to GitHub
   - Select `altitans-website` repository

2. **Configure Project**
   - Framework: Next.js (auto-detected)
   - Root Directory: `./`
   - Build Command: `yarn build` (auto-detected)
   - Output Directory: `.next` (auto-detected)

3. **Add Environment Variables** (CRITICAL)
   
   Click "Environment Variables" and add:

   | Key | Value |
   |-----|-------|
   | `MONGO_URL` | Your MongoDB connection string from Step 1 |
   | `DB_NAME` | `altitans_db` |
   | `NEXT_PUBLIC_BASE_URL` | `https://altitans.com` |
   | `CORS_ORIGINS` | `*` |

   Example:
   ```
   MONGO_URL = mongodb+srv://altitans_admin:yourpassword@altitans-cluster.xxxxx.mongodb.net/
   DB_NAME = altitans_db
   NEXT_PUBLIC_BASE_URL = https://altitans.com
   CORS_ORIGINS = *
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - You'll see "Congratulations!" when done

5. **Your Temporary URL**
   - Vercel will give you a temporary URL like:
   - `https://altitans-website.vercel.app`
   - Test this URL - your website should work!

✅ **Website Deployed on Vercel!**

---

### Step 5: Connect Your Domain (15-20 minutes)

Now connect your domain **altitans.com** to Vercel.

#### 5.1: Add Domain in Vercel

1. **Go to Project Settings**
   - Open your Vercel dashboard
   - Click on your project
   - Go to "Settings" tab
   - Click "Domains" in left menu

2. **Add Domain**
   - Enter: `altitans.com`
   - Click "Add"
   - Also add: `www.altitans.com`
   - Click "Add"

3. **Get DNS Instructions**
   - Vercel will show you DNS settings
   - Keep this page open!

#### 5.2: Update DNS at Your Domain Registrar

**Where did you buy altitans.com?** (Choose your provider below)

---

**A) GoDaddy**

1. Login to GoDaddy.com
2. Go to "My Products" → "Domains"
3. Click on **altitans.com**
4. Click "DNS" or "Manage DNS"
5. Update/Add these records:

   | Type | Name | Value | TTL |
   |------|------|-------|-----|
   | A | @ | 76.76.21.21 | 600 |
   | CNAME | www | cname.vercel-dns.com | 600 |

6. Delete any existing A or CNAME records for @ and www
7. Save changes

---

**B) Namecheap**

1. Login to Namecheap.com
2. Go to "Domain List"
3. Click "Manage" next to **altitans.com**
4. Go to "Advanced DNS" tab
5. Update/Add these records:

   | Type | Host | Value | TTL |
   |------|------|-------|-----|
   | A Record | @ | 76.76.21.21 | Automatic |
   | CNAME Record | www | cname.vercel-dns.com | Automatic |

6. Save changes

---

**C) Hostinger**

1. Login to Hostinger
2. Go to "Domains"
3. Click on **altitans.com**
4. Click "DNS / Nameservers"
5. Update/Add these records:

   | Type | Name | Points to | TTL |
   |------|------|-----------|-----|
   | A | @ | 76.76.21.21 | 3600 |
   | CNAME | www | cname.vercel-dns.com | 3600 |

6. Save

---

**D) Google Domains / Squarespace Domains**

1. Login to domains.google.com or squarespace.com
2. Click on **altitans.com**
3. Go to "DNS" settings
4. Add these records:

   | Type | Host | Data | TTL |
   |------|------|------|-----|
   | A | @ | 76.76.21.21 | 1h |
   | CNAME | www | cname.vercel-dns.com | 1h |

5. Save

---

**E) Other Domain Providers**

Look for "DNS Settings" or "DNS Management" in your domain control panel and add:

- **A Record**: Points `@` (or blank) to `76.76.21.21`
- **CNAME Record**: Points `www` to `cname.vercel-dns.com`

---

#### 5.3: Wait for DNS Propagation

- DNS changes take **30 minutes to 48 hours** to propagate globally
- Usually works within **1-2 hours**
- Check status: https://www.whatsmydns.net/#A/altitans.com

✅ **Domain Connected!**

---

## 🎉 Post-Deployment Checklist

After your website is live at **altitans.com**, verify:

### Test All Pages
- [ ] Home page loads correctly
- [ ] About page shows all information
- [ ] Services page displays all 6 services
- [ ] Research Philosophy page works
- [ ] Research Reports page loads
- [ ] Fees & Subscription page shows pricing
- [ ] Disclosures page shows all compliance info
- [ ] Grievance Redressal page works
- [ ] Privacy Policy page loads
- [ ] Contact page shows form

### Test Contact Form
- [ ] Fill out contact form
- [ ] Submit form
- [ ] See success message
- [ ] Check if submission is stored (Vercel → Project → Storage → MongoDB)

### Test Mobile Responsiveness
- [ ] Open website on mobile phone
- [ ] Check if menu works
- [ ] Test navigation
- [ ] Try contact form on mobile

### Check SEO
- [ ] Search "altitans" on Google (after 1-2 weeks)
- [ ] Check if site appears
- [ ] Verify site title and description

### Security
- [ ] Verify HTTPS (green padlock in browser)
- [ ] Check if www.altitans.com redirects to altitans.com
- [ ] Test contact form security

---

## 📧 Adding Email Notifications (Optional)

Currently, contact form submissions are stored in database only. To get email notifications when someone submits the form:

### Option 1: Resend (Recommended)

1. Sign up at https://resend.com (Free: 100 emails/day)
2. Verify your domain altitans.com
3. Get API key
4. Contact support or hire developer to integrate

### Option 2: SendGrid

1. Sign up at https://sendgrid.com (Free: 100 emails/day)
2. Verify email
3. Create API key
4. Contact support or hire developer to integrate

---

## 🆘 Troubleshooting

### Issue: Website not loading at altitans.com

**Check:**
1. Has it been 2 hours since DNS change? Wait longer
2. Clear browser cache (Ctrl+Shift+Delete)
3. Try incognito/private mode
4. Check DNS propagation: https://www.whatsmydns.net

### Issue: Contact form not working

**Check:**
1. Verify MongoDB connection string in Vercel environment variables
2. Check if MongoDB cluster is active (mongodb.com → Database)
3. Verify IP whitelist in MongoDB (should be 0.0.0.0/0)

### Issue: Website looks broken

**Check:**
1. Hard refresh page (Ctrl+F5)
2. Clear cache
3. Check Vercel deployment logs for errors

### Issue: SSL/HTTPS not working

**Check:**
1. Wait 24 hours after DNS change
2. Vercel automatically provisions SSL
3. Check Vercel dashboard for SSL status

---

## 📞 Getting Help

If you face issues during deployment:

### 1. Vercel Support
- Documentation: https://vercel.com/docs
- Community: https://github.com/vercel/next.js/discussions

### 2. MongoDB Support
- Documentation: https://docs.mongodb.com
- Community: https://www.mongodb.com/community/forums

### 3. Technical Support
- Email: info@altitans.com
- Phone: +91-9098887210

---

## 💰 Costs Summary

| Service | Plan | Cost |
|---------|------|------|
| Vercel Hosting | Hobby (Free) | ₹0 / month |
| MongoDB Atlas | M0 Sandbox | ₹0 / month |
| Domain (altitans.com) | Annual | Already purchased |
| **Total Monthly Cost** | | **₹0** |

### When to Upgrade?

**Vercel Hobby Plan Limits:**
- Bandwidth: 100GB/month (plenty for small site)
- Builds: 6000 minutes/month
- Serverless Functions: 1000 invocations/day

**MongoDB Free Tier Limits:**
- Storage: 512MB (enough for 10,000+ contact submissions)
- RAM: Shared

You'll only need to upgrade if you get:
- 10,000+ monthly visitors (unlikely initially)
- 100+ contact form submissions per day

**Upgrade costs (if needed in future):**
- Vercel Pro: $20/month (~₹1,650)
- MongoDB M10: $57/month (~₹4,700)

---

## 🔄 Updating Website Content

### To Change Text/Content:

1. Go to your GitHub repository
2. Navigate to file you want to edit
3. Click "Edit" button (pencil icon)
4. Make changes
5. Click "Commit changes"
6. Vercel will automatically redeploy (2-3 minutes)

### Common Files to Edit:

- **SEBI Registration Number**: Edit `/app/app/page.js` (search for "INH0000XXXXX")
- **Contact Email**: Edit `/app/app/page.js` (search for "info@altitans.com")
- **Pricing**: Edit `/app/app/page.js` (search for "Fees & Subscription")
- **About Content**: Edit `/app/app/page.js` (search for "About ALTITANS")

---

## ✅ Final Checklist

- [ ] MongoDB database created and connection string saved
- [ ] Vercel account created
- [ ] Code uploaded to GitHub (private repository)
- [ ] Project deployed on Vercel
- [ ] Environment variables added in Vercel
- [ ] Temporary Vercel URL tested and working
- [ ] Domain altitans.com added in Vercel
- [ ] DNS records updated at domain registrar
- [ ] Waited for DNS propagation (1-48 hours)
- [ ] Website accessible at altitans.com
- [ ] HTTPS working (green padlock)
- [ ] All 10 pages tested
- [ ] Contact form tested and working
- [ ] Mobile responsiveness verified
- [ ] README.md and documentation read

---

## 🎊 Congratulations!

Your SEBI-compliant Research Analyst website is now live at **altitans.com**!

The website is:
- ✅ Fully functional with all 10 pages
- ✅ SEBI compliant with all mandatory disclosures
- ✅ Mobile responsive
- ✅ SEO optimized
- ✅ Secure (HTTPS)
- ✅ Professional design
- ✅ Contact form working with database storage

---

**Need ongoing support?**
- For technical issues: Keep documentation handy
- For content updates: Use GitHub web interface
- For major changes: Consider hiring a Next.js developer

**Good luck with ALTITANS! 🚀**
