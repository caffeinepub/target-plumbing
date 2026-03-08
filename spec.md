# Target Plumbing

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full 5-page marketing website for Target Plumbing, Houston TX
- Homepage with hero, trust indicators, service overview, why-choose-us, reviews, service area, and final CTA
- Services page with detailed sections for all 7 services
- About page covering company values and mission
- Reviews page showcasing 5.0 star reputation with testimonials
- Contact page with phone, address, contact form, Google Maps embed, and business hours
- Persistent navigation header and footer with phone CTA
- Contact form that stores submissions in backend

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan

### Backend
- `ContactSubmission` type: name, email, phone, message, service, timestamp
- `submitContact` update: store a contact form submission
- `getContactSubmissions` query (admin): retrieve all submissions

### Frontend Pages
1. **Homepage** (`/`)
   - Hero: headline "Trusted Plumbing Services in Houston", subheadline, Call Now + Request Service CTAs
   - Trust bar: 5.0 Google rating badge, Licensed & Insured badge
   - Services grid: 6 service cards with icons
   - Why Choose Us: 4 feature columns
   - Customer Reviews: 3 testimonial cards
   - Service Area section
   - Bottom CTA banner

2. **Services** (`/services`)
   - 7 detailed service sections each with description, benefits list, and when-to-call callout

3. **About** (`/about`)
   - Company story, values (quality, reliability, honest pricing, satisfaction)
   - Houston-focused copy

4. **Reviews** (`/reviews`)
   - 5.0 star hero banner
   - Grid of testimonial cards with reviewer name, rating stars, and quote

5. **Contact** (`/contact`)
   - Contact info card (phone, address, hours)
   - Contact form (name, email, phone, service dropdown, message)
   - Google Maps iframe embed for 2870 Gessner Rd Unit C013, Houston TX 77080

### Shared Components
- `<Header>`: logo/brand name, nav links, sticky "Call Now" button
- `<Footer>`: contact details, nav links, copyright
- `<ServiceCard>`: icon, title, short description, link
- `<TestimonialCard>`: star rating, quote, reviewer name
- SEO meta tags per page (title, description targeting Houston plumbing)
