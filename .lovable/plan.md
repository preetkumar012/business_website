# Digital Agency Website — Build Plan

## Goal
Create a polished, responsive digital-agency experience that presents the agency clearly, showcases its services and concept work honestly, and gives prospective clients a straightforward way to start a conversation. Build the public experience first, then extend it into the requested managed content and admin workflows.

## Architecture
- Keep the existing TanStack Start, React, TypeScript, and Tailwind v4 foundation; this project is not a Next.js app, so use its supported file-based routes and server boundaries instead of replacing its framework.
- Organize public pages as top-level routes and reuse focused navigation, footer, service, work, pricing, process, and inquiry UI.
- Start with clearly labeled sample service and concept-project content; avoid invented client logos, endorsements, and performance claims.
- Use Lovable Cloud for persistent inquiry/content data and secure account-backed administration when that phase is reached. Do not introduce MongoDB, Auth.js, or private credentials into the browser.
- Keep administrative access and writes protected on the server, not just hidden in the interface. Confirm whether admin profile details are needed before designing their storage.

## Design Direction
An editorial creative-studio look: near-black graphite and deep navy surfaces, restrained electric-blue and violet details, crisp white typography, and selective luminous imagery. Use confident oversized headlines, asymmetric project framing, fine rules, compact navigation, and purposeful motion rather than generic SaaS cards, excessive glow, or decoration without meaning. Respect reduced-motion preferences and keep mobile layouts touch-friendly.

## Delivery Sequence
1. Establish the route/content structure and a reusable visual foundation; replace the starter placeholder with the complete homepage, responsive navigation, and footer.
2. Add the public agency pages: about, services and individual services, portfolio and project details, pricing, process, testimonials, insights, contact, quote, FAQ, and legal pages.
3. Add validated project inquiries, persistent storage, confirmation/notification paths, and secure admin access through Lovable Cloud.
4. Build working admin content and lead-management screens; connect editable services, pricing, portfolio, testimonials, blog, and site settings to persistent data.
5. Finish accessibility, motion/reduced-motion behavior, metadata, sitemap/robots, responsive checks, and targeted functional/security verification.

## First Milestone
Implement the design foundation and usable homepage first: navigation with a services menu, the specified hero, agency introduction, six service groups, clearly marked concept work, differentiators, technology list, process, transparent pricing approach, placeholder-labelled testimonials, FAQ, inquiry CTA, and footer. Use “Northstar Digital” only as a temporary brand name pending the user's choice. Do not implement authentication until the profile-data question is answered.

## Technical Notes
- Preserve the existing generated route tree and test conventions; route files, not `src/pages`, define pages.
- Give each public page distinct title, description, Open Graph, and Twitter-card metadata.
- Use semantic design tokens in the global stylesheet; avoid hardcoded component colors.
- A contact form must not imply a successful email or stored inquiry until the Cloud-backed flow is implemented.
