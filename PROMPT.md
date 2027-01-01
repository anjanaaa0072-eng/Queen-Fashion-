# Refined Google AI Studio Prompt — Queen Studio

Copy and paste the prompt below into Google AI Studio anytime you want to recreate, extend, or refine **Queen Studio**:

---

> Build an elegant, high-converting, responsive e-commerce storefront for **Queen Studio**, a modern fashion and dress boutique selling all types of dresses and curated fashion items (evening gowns, cocktail & midi dresses, breathable daywear, festive & bridal couture, handbags/accessories, and made-to-measure bespoke tailoring).
>
> **Brand Identity & Visual Direction**
> - Aesthetic: Refined luxury editorial boutique — crisp alabaster canvas (`#FAFAFA`), warm-cool neutral stone surfaces (`#F3F2F0`), hairline borders (`#E6E4E0`), deep charcoal-espresso ink (`#171614`), and one disciplined royal plum accent (`#5A1E30`) reserved for primary CTAs, active tabs, and focus states.
> - Typography: Pair **Cormorant Garamond** for display headings and the brand wordmark with **Plus Jakarta Sans** for clean UI prose and navigation. Use tabular numerals (`tabular-nums`) for all prices, quantities, and order totals.
> - Header: Clean single-row, three-zone sticky top bar — left brand wordmark (`Queen Studio`), center concise single-line links (`Dresses`, `Evening`, `Daywear`, `Accessories`, `Atelier`), right primary `Bag (count)` button.
>
> **Core Storefront Sections & Layout**
> 1. **Campaign Hero & Promises Strip**: Full-bleed editorial fashion banner with a balanced headline, concise description, `Explore Collection` primary CTA, `Made to Measure` secondary CTA, and a clean 4-column studio promise row below (complimentary shipping threshold, XS–XL & custom sizing, Cash on Delivery, 14-day returns).
> 2. **Interactive Collection Grid**: Uniform 3-column desktop / 2-column tablet / 1-column mobile catalog grid with crisp 4:3 studio photography, subtle hover lift, shade swatches, wishlist heart toggle, and instant `Add to Bag` button with visual confirmation. Include category filter tabs, real-time search input, sort dropdown (`Featured`, `New Arrivals`, `Price: Low to High`, `Price: High to Low`), and quick access to Saved Pieces and Order History.
> 3. **Atelier Craftsmanship & Client Proof**: Editorial split highlighting fabric provenance, small-batch tailoring discipline, and attributable client testimonials.
> 4. **Refined Footer**: Brand summary, category quick links, client care actions, and studio contact details.
>
> **Interactive Shopping Experience (Client-Side & `localStorage` Persisted)**
> - **Product Detail Modal**: Image on the left, contiguous purchase module on the right with price, fabric/fit/care notes, shade swatch selector, size selector (`XS`–`XL`, `Custom`, `One Size`), expandable measurement size guide table, `Add to Bag` CTA, and wishlist save toggle.
> - **Slide-Over Shopping Bag & Checkout Drawer**: Free-shipping threshold progress bar, itemized list with quantity steppers and remove buttons, subtotal/shipping calculation, express checkout form (Name, Phone, Email, Address, City, Postal Code, optional tailoring note, payment method choice: `Cash on Delivery` or `Pay at Studio / Card`), and an instant order confirmation receipt stored in Order History.
> - **Accessibility & Performance**: WCAG AA contrast, keyboard `Escape` support for modals/drawers, visible focus rings, `prefers-reduced-motion` compliance, zero broken images, and responsive layout from mobile through 1440px desktop.
>
> **GitHub & GitHub Pages Hosting Setup**
> - Configure `vite.config.ts` with `base: './'` and import all image assets via ES modules so they resolve on both root domains and GitHub Pages subpaths (`/<repo-name>/`).
> - Include `.github/workflows/deploy.yml` for automated GitHub Actions deployment to GitHub Pages, plus the `gh-pages` dev dependency with `predeploy` and `deploy` npm scripts.
> - Provide a clear `README.md` documenting local development and both deployment options.
