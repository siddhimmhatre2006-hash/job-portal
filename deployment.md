# CareerConnect deployment guide

## 1. Project overview

CareerConnect is a client rendered job discovery frontend. It currently includes a landing page, job search and detail pages, company directory, saved jobs, profile form, and demo login and registration pages. The authentication and profile forms do not persist to a backend.

## 2. Technology stack and detected versions

- React 18.3.1 and React DOM 18.3.1
- Vite (package range `^6.0.5`; the installed build reported Vite 6.4.6)
- React Router DOM 6.28.x (package range `^6.28.0`)
- lucide-react `^0.468.0`
- JavaScript ES modules, CSS, npm and `package-lock.json`
- Node.js 22.20.0 was available during this audit. Use a current Node.js 20 or 22 LTS release.

## 3. System requirements

Install Node.js LTS, npm (bundled with Node), Git, and a GitHub account. Vercel can build this Vite app without a server runtime.

## 4. Project folder structure

```text
src/                 React app, styles and sample data
src/config/api.js    API URL, timeout, endpoint and seed configuration
src/services/        Reusable API request and job service helpers
index.html           Vite entry document
package.json         Scripts and dependencies
package-lock.json    Exact npm dependency resolution
deployment.md        This guide
```

## 5. Installation instructions

```bash
git clone <your-github-repository-url>
cd <repository-folder>
npm ci
```

## 6. Local development setup

Copy `.env.example` to `.env.local`, edit the values as needed, then run:

```bash
npm run dev
```

Open the local URL printed by Vite. Stop the server with Ctrl+C.

## 7. Environment variables

| Variable | Purpose | Example |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Public API base URL; browser visible | `https://api.example.com/api` |
| `VITE_ENABLE_SEED_DATA` | Current shared configuration default is seed enabled | `true` |

Vite variables are embedded in browser assets. Never put passwords, private keys, or server secrets in a `VITE_` variable. `.env*` files are ignored by Git; `.env.example` is safe to commit.

## 8. Seed data enable/disable

Set `VITE_ENABLE_SEED_DATA=true` for bundled examples. Set it to `false` to select backend mode in the centralized API configuration. Restart the dev server after changing environment files. **Current limitation:** the pre-existing UI imports sample records directly, and only the new job service honors the toggle. The pages have not yet been migrated to that service, so disabling seed data does not yet remove all sample content or load backend data.

## 9. API backend configuration

Set `VITE_API_BASE_URL` to the backend's browser-accessible URL. The API client supports JSON and multipart bodies, bearer tokens supplied by the caller, request timeouts, HTTP errors, expired sessions, and network/CORS guidance. The job service expects `GET /jobs` to return either an array or `{ "data": [] }`. Configure backend CORS to allow the deployed frontend origin. Do not store authentication tokens in local storage without a security review. The current demo does not authenticate against a server.

## 10. Production build

```bash
npm ci
npm run build
npm run preview
```

Vite writes production assets to `dist/`.

## 11–17. GitHub and Vercel deployment

1. Create an empty repository on GitHub. Do not initialize it with a README if the project already has one.
2. In this project, initialize Git if needed and commit the source:

   ```bash
   git init
   git add .
   git commit -m "Prepare CareerConnect frontend"
   git branch -M main
   git remote add origin <your-github-repository-url>
   git push -u origin main
   ```

3. Sign in to Vercel, choose **Add New → Project**, import the GitHub repository, and authorize access if asked.
4. Vercel should detect Vite. Confirm framework **Vite**, build command `npm run build`, and output directory `dist`. Install command can remain `npm install` (or use `npm ci` in a custom build command if desired).
5. Add public environment variables in Vercel Project Settings → Environment Variables. Add them separately for Preview and Production as appropriate. Set `VITE_ENABLE_SEED_DATA=true` for the current sample-data demo.
6. Deploy. Vercel builds and publishes the `dist` directory. No `vercel.json` is needed for this standard Vite SPA; Vercel provides SPA routing support for Vite deployments.

## 18. Test the deployed application

Open the deployment URL and check `/`, `/jobs`, `/companies`, `/login`, `/register`, `/saved`, `/profile`, and a valid `/jobs/<id>` URL. Also refresh a nested route and open a nonexistent URL to verify route handling.

## 19. Custom domain

In Vercel Project Settings → Domains, add the domain and follow the DNS records Vercel displays. Wait for verification and HTTPS provisioning, then test the domain.

## 20. Troubleshooting

- **Build fails:** check the Vercel build log, confirm Node LTS, and run `npm ci && npm run build` locally.
- **Blank page:** inspect the browser console and confirm the deployment uses the Vite `dist` output.
- **API network/CORS error:** verify the public API URL, backend availability, HTTPS, and allowed frontend origin.
- **Environment change not visible:** Vite values are build-time values; save the setting and redeploy.
- **Direct route fails:** confirm Vercel detected the project as Vite and did not override its framework routing behavior.

## 21–22. Update and redeploy

Make changes locally, build, then push to the connected branch:

```bash
npm run build
git add .
git commit -m "Update frontend functionality"
git push origin main
```

Vercel automatically builds a production deployment from the connected production branch. Other branches and pull requests receive Preview deployments.

## 23. Configure a future backend

Deploy the backend first, configure its CORS allowlist, set `VITE_API_BASE_URL` in Vercel, and define the agreed response schema and endpoints. Migrate UI data access to `src/services/` before turning off seed mode. Keep secrets and authorization enforcement on the server.

## 24. Rollback

In Vercel Project → Deployments, select a previously successful deployment and use **Promote to Production** or **Redeploy**. Revert a source change with Git and push to create a new deployment when a code rollback is needed.

## 25. Production maintenance checklist

- Keep dependencies and Node LTS current; review security advisories.
- Run `npm ci` and `npm run build` before merging.
- Keep secrets out of Git and browser environment variables.
- Check Vercel build logs and browser errors after releases.
- Verify links, nested route refresh, mobile layouts, and backend CORS.
- Keep a known-good deployment available for rollback.

## Audit status

The public landing page is `/`, the combined login/signup demo is `/auth`, and the candidate/recruiter workspace is `/dashboard`. `/login` and `/register` remain aliases. `/dashboard`, `/profile`, and `/saved` require a demo session. Demo users store name, email and role in local storage; passwords are not stored. Demo accounts are browser-local and should not be treated as secure authentication. Recruiters can create local-only demo job drafts in the dashboard; application management is not connected to persistence.

The production build and direct development-server responses for `/`, `/auth`, `/dashboard`, `/jobs`, and `/profile` were verified. `npm audit --omit=dev` reports two React Router dependency advisories (one moderate, one high); npm reported no fix available. Lint, type-check, automated tests, and interactive browser/device testing are not configured in this repository and were not run. Existing job pages still import sample records directly rather than using the new job service, so the seed toggle does not yet switch all UI data to a real backend. The catch-all route remains a generic placeholder rather than a dedicated 404 design. Current assessment: **READY WITH MINOR WARNINGS** for deploying and demonstrating the frontend; not ready for live authentication or backend use.
