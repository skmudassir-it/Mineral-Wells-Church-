```markdown
# Skill: Mineral Wells Church – Modern Website (Next.js)

## 1. Project overview

**Name:** Mineral Wells Church  
**Location:** 5400 Center Hill Rd., Olive Branch, MS 38654, United States  
**Phone:** (662) 895-2208  
**Email:** info@mineralwellschurch.org  
**Existing site:** https://www.mineralwellschurch.org/aboutus-1  
**Facebook:** https://www.facebook.com/mineralwellsumc  

**Goal:**  
Create a modern, welcoming, and interactive church website in Next.js that:

- Clearly communicates who Mineral Wells Church is, what they believe, and how to get involved.
- Makes it easy to find service times, location, ministries, and events.
- Highlights community, warmth, and spiritual growth.
- Integrates Facebook for updates and social proof.
- Uses modern UI patterns: glassmorphism, soft glow lights, smooth animations, carousels, and testimonials.

---

## 2. Target audience

- **Primary:** Local families, young adults, and long-time church members in/around Olive Branch, MS.
- **Secondary:** New residents searching for a church home, online visitors, and people invited by members.

**Key needs:**

- Quickly see **service times** and **location**.
- Understand **beliefs**, **mission**, and **what to expect** on a first visit.
- Discover **ministries**, **small groups**, **youth/kids programs**, and **events**.
- Easily **contact** the church or submit a **prayer request**.

---

## 3. Site structure & pages

### 3.1 Main navigation

- **Home**
- **About**
- **Ministries**
- **Sermons** (optional if content available)
- **Events**
- **Plan Your Visit**
- **Give** (if online giving exists)
- **Contact**

### 3.2 Footer links

- **Privacy Policy**
- **Terms / Disclaimer** (simple)
- **Facebook link**
- **Address & map**
- **Phone & email**

---

## 4. Page-by-page details

### 4.1 Home page

**Sections (in order):**

1. **Hero section (glass + glow)**
   - Background: subtle gradient + blurred shapes + soft glow.
   - Foreground: glassmorphism card with:
     - Church name: “Mineral Wells Church”
     - Tagline: e.g. “A place to belong, grow, and serve.”
     - CTA buttons:
       - “Plan Your Visit”
       - “Watch / Join Us on Facebook” (links to Facebook page)
   - Optional: looping background video or subtle animated gradient.

2. **Quick info strip**
   - Horizontal bar with:
     - **Service Times** (e.g. Sunday Worship – time TBD)
     - **Location** (5400 Center Hill Rd., Olive Branch, MS 38654)
     - **Get Directions** (link to Google Maps)
   - Icons + small glass cards.

3. **About preview**
   - Short paragraph about the church’s mission and heart.
   - “Learn More” button → About page.
   - Background: light glass card over soft gradient.

4. **Ministries carousel (corousel)**
   - Interactive carousel with cards for:
     - Kids Ministry
     - Youth / Students
     - Adult Small Groups
     - Worship & Music
     - Outreach / Missions
   - Each card: icon, title, 1–2 sentence description, “View Ministry” link.

5. **Testimonials section**
   - 3–5 testimonials from members/attendees.
   - Layout: glass cards with subtle glow on hover.
   - Each testimonial:
     - Name (first name + last initial is fine)
     - Short quote
     - Optional: role (e.g. “Member since 2018”)

6. **Upcoming events**
   - List or carousel of upcoming events:
     - Event name
     - Date & time
     - Short description
     - “View Details” → Events page
   - If no events, show “No upcoming events—check back soon or follow us on Facebook.”

7. **Facebook highlight**
   - Section with:
     - Facebook logo + “Stay connected with us on Facebook”
     - Button: “Visit our Facebook Page”
   - Optional: embedded Facebook Page plugin (if allowed).

8. **Call to action**
   - “Plan Your Visit” + “Contact Us” buttons.
   - Short encouraging text: “We’d love to meet you this Sunday.”

---

### 4.2 About page

**Sections:**

- **Who we are**
  - Mission statement.
  - Brief history of Mineral Wells Church.
- **What we believe**
  - High-level beliefs (Christian, Bible-based, grace, community, etc.).
- **Our pastor & leadership**
  - Pastor photo + short bio.
  - Key staff/leadership with names and roles.
- **Our story in Olive Branch**
  - Emphasis on serving the local community.

---

### 4.3 Ministries page

**Layout:**

- Grid or cards with glass effect.
- Each ministry card:
  - Title
  - Short description
  - Meeting times (if applicable)
  - Contact info or “Learn more” link (optional).

**Example ministries:**

- Kids Ministry
- Youth / Students
- Adult Small Groups
- Worship & Music
- Missions & Outreach
- Prayer Ministry

---

### 4.4 Sermons page (optional)

- If sermons exist:
  - List or cards with:
    - Title
    - Date
    - Speaker
    - Link to video/audio (YouTube, Facebook, etc.).
- Filters by series or date (optional).

---

### 4.5 Events page

- List of upcoming events:
  - Event name
  - Date & time
  - Location
  - Description
- Optional: calendar-style view.
- CTA: “Follow us on Facebook for the latest updates.”

---

### 4.6 Plan Your Visit page

**Sections:**

- **Welcome message**
- **What to expect**
  - Dress style, worship style, length of service.
- **Service times**
- **Parking & entrance info**
- **Kids check-in info**
- **Map & directions**
- CTA: “Have questions? Contact us” with link to Contact page.

---

### 4.7 Give page (if applicable)

- Short explanation of why giving matters.
- Link/button to online giving platform (if exists).
- Alternative: instructions for in-person giving.

---

### 4.8 Contact page

**Fields:**

- Name
- Email
- Phone (optional)
- Message
- Dropdown: “Reason for contact” (General, Prayer Request, Visit, Volunteer, Other)

**Also show:**

- Address
- Phone
- Email
- Map embed (Google Maps)
- Facebook link

---

## 5. Design system & UI

### 5.1 Visual style

- **Overall style:** Modern, clean, warm, and inviting.
- **Theme:** Light mode with soft gradients and glassmorphism.
- **Colors (example palette):**
  - Primary: soft deep blue `#1E3A8A`
  - Accent: warm gold `#FBBF24`
  - Background: very light gray/blue `#F3F4F6`
  - Glass cards: white with opacity (e.g. `rgba(255,255,255,0.12)`), blur, subtle border.
- **Glow effects:**
  - Use soft outer glows around key buttons and hero elements.
  - Example: box-shadow with colored blur for CTAs.

### 5.2 Typography

- **Headings:** Modern sans-serif (e.g. Inter, Poppins).
- **Body:** Clean sans-serif (e.g. Inter).
- **Hierarchy:**
  - H1: Hero titles, page titles.
  - H2: Section titles.
  - H3/H4: Subtitles, card titles.

### 5.3 Components

- **Glass card:**
  - Background: semi-transparent white.
  - Backdrop blur.
  - Border: 1px solid with low opacity.
  - Rounded corners.
  - Soft shadow.

- **Buttons:**
  - Primary: filled with gradient or solid primary color + glow.
  - Secondary: outline or glass style.

- **Carousel (corullosal):**
  - Smooth horizontal scroll.
  - Auto-play with pause on hover.
  - Dots or arrows for navigation.
  - Used for ministries and testimonials.

- **Testimonials:**
  - Glass cards with quote icon.
  - Slight scale-up and glow on hover.

- **Interactive elements:**
  - Hover states on cards and buttons.
  - Subtle motion (Framer Motion or CSS transitions).

---

## 6. Tech stack & architecture

### 6.1 Core stack

- **Framework:** Next.js (latest stable)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (preferred) or CSS Modules
- **UI patterns:** Glassmorphism, gradients, glow effects
- **Animations:** Framer Motion or CSS transitions
- **Forms:** Next.js API routes or external form service
- **Deployment:** Vercel or similar

### 6.2 Pages & routing (Next.js)

- `/` → Home
- `/about` → About
- `/ministries` → Ministries
- `/sermons` → Sermons (optional)
- `/events` → Events
- `/visit` → Plan Your Visit
- `/give` → Give (optional)
- `/contact` → Contact

---

## 7. Content model (data structures)

### 7.1 Testimonials

```ts
type Testimonial = {
  name: string;
  role?: string;
  quote: string;
};
```

### 7.2 Ministries

```ts
type Ministry = {
  id: string;
  name: string;
  description: string;
  meetingTimes?: string;
  contactEmail?: string;
};
```

### 7.3 Events

```ts
type Event = {
  id: string;
  title: string;
  date: string; // ISO string
  time?: string;
  location?: string;
  description: string;
};
```

### 7.4 Sermons (optional)

```ts
type Sermon = {
  id: string;
  title: string;
  date: string;
  speaker: string;
  videoUrl?: string;
  audioUrl?: string;
  description?: string;
};
```

---

## 8. Integrations

### 8.1 Facebook

- **Link:** Use clear CTAs to the Facebook page:
  - Header or top-right icon.
  - Home page “Stay connected” section.
- **Optional embed:**
  - Facebook Page plugin in a dedicated section on Home or Contact.

### 8.2 Maps

- Embed Google Maps iframe on:
  - Home (small)
  - Plan Your Visit
  - Contact

---

## 9. Accessibility & performance

- **Accessibility:**
  - Proper heading hierarchy.
  - Sufficient color contrast (even with glass and glow).
  - Alt text for images.
  - Keyboard navigable carousels and buttons.

- **Performance:**
  - Optimize images.
  - Use Next.js Image component.
  - Avoid heavy animations on mobile.

---

## 10. SEO & metadata

- **Basic SEO:**
  - Title: “Mineral Wells Church | Olive Branch, MS”
  - Meta description: Short, welcoming description of the church.
  - Open Graph tags for social sharing.
- **Structured content:**
  - Include address and contact info in footer and Contact page.
  - Use semantic HTML for sections.

---

## 11. Example hero copy (editable)

- **Headline:** “Welcome to Mineral Wells Church”
- **Subheadline:** “A Christ-centered community in Olive Branch, MS, where you can belong, grow, and serve.”
- **Primary CTA:** “Plan Your Visit”
- **Secondary CTA:** “Connect on Facebook”

---

## 12. Implementation notes (from a 15-year full-stack dev mindset)

- Use **Next.js App Router** with server components where appropriate.
- Centralize data (testimonials, ministries, events) in a simple JSON/TS file or headless CMS if needed later.
- Create reusable components:
  - `GlassCard`
  - `GlowButton`
  - `Carousel`
  - `SectionHeader`
- Keep styling consistent via Tailwind config (colors, shadows, radii).
- Ensure mobile-first design; test on small screens for readability and tap targets.
```
# 13. Component Library (Next.js + Tailwind + shadcn/ui)

A reusable component library ensures consistency, speed, and scalability.

## 13.1 Core Components

### **GlassCard**
- Semi-transparent white background (`rgba(255,255,255,0.12)`)
- Backdrop blur (`backdrop-blur-md`)
- Border: `border border-white/20`
- Rounded corners: `rounded-2xl`
- Shadow: soft glow on hover

### **GlowButton**
- Gradient background (blue → gold)
- Glow shadow: `shadow-[0_0_20px_rgba(251,191,36,0.5)]`
- Hover: scale + stronger glow
- Variants:
  - Primary (filled)
  - Secondary (glass outline)

### **SectionHeader**
- Title + subtitle
- Centered or left-aligned
- Optional decorative glow line

### **Carousel**
- Built with:
  - Swiper.js **or**
  - Embla Carousel (lightweight)
- Features:
  - Auto-play
  - Pause on hover
  - Touch-friendly
  - Dots + arrows
  - Smooth easing transitions

### **TestimonialCard**
- Glass card
- Quote icon
- Name + role
- Fade-in animation on scroll

### **Navbar**
- Sticky top
- Glass background on scroll
- Mobile menu with slide-down animation

### **Footer**
- 3–4 columns:
  - Quick links
  - Contact info
  - Map
  - Social links
- Soft gradient background

---

# 14. Animations & Motion Design

## 14.1 Global Motion Principles
- Smooth, subtle, meaningful
- Avoid overwhelming users
- Use **Framer Motion** for:
  - Fade-in on scroll
  - Slide transitions
  - Hover micro-interactions

## 14.2 Recommended Animations
- **Hero text fade + upward motion**
- **Glow pulse** on CTA buttons
- **Carousel slide transitions**
- **Glass card hover lift**
- **Soft gradient background shift**

---

# 15. Glow Light System

## 15.1 Glow Types
- **Ambient glow**: behind hero elements
- **Button glow**: CTA emphasis
- **Card glow**: hover state
- **Section glow**: subtle background accents

## 15.2 Glow Colors
- Blue glow: `rgba(30,58,138,0.45)`
- Gold glow: `rgba(251,191,36,0.45)`
- White glow: `rgba(255,255,255,0.25)`

## 15.3 Glow Usage Guidelines
- Use glow sparingly for emphasis
- Avoid glow on long text blocks
- Keep glow radius soft (20–60px)

---

# 16. Glassmorphism Guidelines

## 16.1 Glass Layer Settings
- Background: `rgba(255,255,255,0.12)`
- Border: `1px solid rgba(255,255,255,0.2)`
- Blur: `backdrop-blur-md`
- Shadow: soft, diffused

## 16.2 Where to Use Glass
- Hero card
- Testimonials
- Ministries cards
- Contact form container
- Navigation bar (on scroll)

---

# 17. Color & Theme System

## 17.1 Primary Colors
- **Deep Blue:** `#1E3A8A`
- **Warm Gold:** `#FBBF24`
- **Soft White:** `#F9FAFB`

## 17.2 Backgrounds
- Light gradient:
  - `from-[#EEF2FF] to-[#F8FAFC]`
- Optional dark mode (future):
  - `from-[#0F172A] to-[#1E293B]`

## 17.3 Shadows
- Soft glow: `0 0 20px rgba(251,191,36,0.4)`
- Card shadow: `0 4px 20px rgba(0,0,0,0.1)`

---

# 18. Content Writing Guidelines

## 18.1 Tone
- Warm
- Welcoming
- Faith-centered
- Community-focused
- Clear and simple

## 18.2 Voice
- “We invite you…”
- “You’re welcome here…”
- “Join us this Sunday…”

## 18.3 Avoid
- Overly formal language
- Long paragraphs
- Heavy theological jargon

---

# 19. Facebook Integration Details

## 19.1 Basic Integration
- Add Facebook icon in header + footer
- CTA: “Connect with us on Facebook”
- Link: https://www.facebook.com/mineralwellsumc

## 19.2 Optional Embeds
- Facebook Page Plugin
- Facebook Events Plugin
- Facebook Videos (sermons)

## 19.3 Auto-Sync Strategy (optional future)
- Use Facebook Graph API to:
  - Pull events
  - Pull posts
  - Display latest updates on Home page

---

# 20. Deployment & Hosting

## 20.1 Recommended Hosting
- **Vercel** (best for Next.js)
- Automatic SSL
- Automatic CI/CD
- Fast global edge network

## 20.2 Build Settings
- Node 18+
- Next.js App Router
- Image Optimization enabled
- Incremental Static Regeneration (ISR) for events/sermons

---

# 21. Performance Checklist

- Use Next.js `<Image />` for all images
- Lazy-load carousels
- Preload hero fonts
- Minimize heavy glow effects on mobile
- Use SVG icons
- Compress background images

---

# 22. SEO Checklist

- Title: “Mineral Wells Church | Olive Branch, MS”
- Meta description: 150–160 characters
- OG tags:
  - `og:title`
  - `og:description`
  - `og:image`
  - `og:url`
- JSON-LD:
  - LocalBusiness schema
  - Church schema (optional)
- Sitemap.xml
- robots.txt

---

# 23. Final Deliverables

## 23.1 Pages
- Home
- About
- Ministries
- Events
- Sermons (optional)
- Plan Your Visit
- Give (optional)
- Contact

## 23.2 Components
- GlassCard
- GlowButton
- Carousel
- TestimonialCard
- Navbar
- Footer
- SectionHeader

## 23.3 Integrations
- Facebook
- Google Maps
- Contact form API

## 23.4 Visual System
- Glow lights
- Glassmorphism
- Gradients
- Animations

---

# 24. Developer Notes (15-year full-stack perspective)

- Keep components modular and reusable
- Use Tailwind config for:
  - Colors
  - Shadows
  - Radii
  - Animations
- Use Framer Motion for hero + section transitions
- Use dynamic imports for heavy components (carousel)
- Keep content in JSON or MDX for easy updates
- Prepare for future CMS integration (Sanity, Strapi, or Notion)

---

# 25. Ready-to-Build Summary

This skill.md file contains **everything needed** to build a modern, interactive, visually stunning church website for **Mineral Wells Church** using:

- **Next.js**
- **Tailwind CSS**
- **shadcn/ui**
- **Framer Motion**
- **Glassmorphism**
- **Glow lighting**
- **Carousels**
- **Testimonials**
- **Facebook integration**

It is now a complete blueprint for development, design, and deployment.
