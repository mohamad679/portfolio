# Deployment Guide for Mohammad Asgari's Portfolio

Follow these step-by-step instructions to push the codebase to GitHub, deploy it to Vercel, link a custom domain, and configure Google search indexing.

## Step 1: Git Initialization & Initial Commit
Open your terminal in the workspace root (`/portfolio`) and run the following commands:
```bash
# Initialize git repository
git init

# Add all files to staging (verify .gitignore is in place to ignore node_modules, .next, and local env files)
git add .

# Create initial commit
git commit -m "feat: complete portfolio site architecture and static content (Phase 1-7)"
```

## Step 2: Create GitHub Repository
1. Go to [github.com](https://github.com) and sign in.
2. Click the **New** repository button.
3. Set the repository name to: `portfolio` (or your preferred name).
4. Set visibility to **Public** or **Private** (Vercel supports both).
5. Do **NOT** initialize the repository with a README, `.gitignore`, or license (as these already exist in your codebase).
6. Click **Create repository**.

## Step 3: Link Remote & Push to GitHub
Copy the remote repository URL from the GitHub setup page and run:
```bash
# Link local repository to the GitHub remote
git remote add origin https://github.com/mohi679/portfolio.git

# Rename default branch to main
git branch -M main

# Push code to GitHub
git push -u origin main
```

## Step 4: Import to Vercel
1. Go to [vercel.com](https://vercel.com) and log in (or sign up using GitHub).
2. Click **Add New...** → **Project**.
3. Under "Import Git Repository", find your newly pushed repository `mohi679/portfolio` and click **Import**.
4. Vercel will auto-detect the framework as **Next.js**. Leave the Build and Output settings at their defaults.

## Step 5: Configure Environment Variables
Before clicking Deploy, expand the **Environment Variables** section and add the following variables:

| Key | Value | Notes |
| :--- | :--- | :--- |
| `RESEND_API_KEY` | `re_yourApiKeyHere` | Your API key obtained from Resend.com dashboard. |
| `CONTACT_EMAIL` | `m.asgari77@gmail.com` | Destination inbox for the contact form messages. |
| `NEXT_PUBLIC_SITE_URL` | `https://mohammadasgari.dev` | Your custom production domain URL (used for sitemaps, robots, metadata, and canonical references). |

## Step 6: Deploy
1. Click **Deploy**.
2. Vercel will build and compile the application. Prerendering should complete successfully within 1-2 minutes.
3. Once completed, you will receive a generic Vercel deployment URL (e.g., `portfolio-mohi679.vercel.app`).

## Step 7: Configure Custom Domain
1. In the Vercel project dashboard, navigate to **Settings** → **Domains**.
2. Enter your custom domain: `mohammadasgari.dev` (or the domain you own on Namecheap).
3. Click **Add**.
4. Vercel will display DNS instructions:
   - For an **A record**: Point `@` to Vercel's IP: `76.76.21.21`
   - For a **CNAME record**: Point `www` to `cname.vercel-dns.com`
   - Alternatively, you can configure Vercel's Nameservers:
     - `ns1.vercel-dns.com`
     - `ns2.vercel-dns.com`

## Step 8: Update Namecheap Nameservers
1. Log in to your **Namecheap** account.
2. Select your domain from the **Domain List** and click **Manage**.
3. Under the **Nameservers** section, select **Custom DNS** from the dropdown.
4. Input Vercel's nameservers as instructed above.
5. Click the green checkmark to save.
6. *Note: DNS propagation can take between 24 to 48 hours.*

## Step 9: Register with Google Search Console
1. Go to [Google Search Console](https://search.google.com/search-console).
2. Add your production domain (`https://mohammadasgari.dev`) as a new property.
3. Verify ownership using one of Google's recommended methods (e.g. TXT record in Namecheap DNS settings, or HTML file upload via Vercel).
4. Once verified, navigate to **Sitemaps** in the left sidebar.
5. Enter the relative sitemap path: `sitemap.xml` (i.e. `https://mohammadasgari.dev/sitemap.xml`).
6. Click **Submit**. Google will now crawl and index your static project detail pages, live sandboxes, and technical blog deep-dives.
