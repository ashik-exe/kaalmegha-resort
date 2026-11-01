# Kaalmegha Country Club & Resort — Premium Redesign Demo

This repository contains the interactive, executive-ready redesign demo for **Kaalmegha Country Club & Resort** (Gazipur, Bangladesh). Designed specifically for presentation to resort ownership and general management to demonstrate how an elevated visual identity, editorial typography, and a modern digital booking experience can capture direct high-ticket reservations.

---

## 🌲 Key Accomplishments & Design Strategy

1. **Elevated Typography & Bilingual Harmony:**
   - **Bengali Headings:** *Noto Serif Bengali* (providing dignified, graceful letterforms that prevent clipping or awkward breaks).
   - **Bengali Body, Navigation & UI:** *Hind Siliguri* (clean, legible sans-serif for responsive readability across mobile viewports).
   - **English Headings:** *Cormorant Garamond* (traditional luxury editorial serif with high distinction).
   - **English Body & UI:** *Plus Jakarta Sans* (crisp, modern geometric sans with balanced spacing).

2. **Food & Dining — Complete Architectural Redesign:**
   - **5-Part Structure:**
     1. *Editorial Hero:* "A Taste of Kaalmegha" introducing the forest culinary heritage with high-resolution authentic pavilion photography.
     2. *Dining Experience:* Deep dive into three verified cuisine styles: Bengali Heritage (ঐতিহ্যবাহী বাংলা রন্ধনশৈলী), Royal Mughlai (মুঘলাই আভিজাত্য), and Contemporary Continental.
     3. *Dining Packages:* 3 visually distinct package cards for **Silver (BDT 2,190)**, **Gold (BDT 3,190)**, and **Platinum (BDT 4,190)** with an interactive Breakfast / Lunch / Dinner course inspector and prominent resort pricing disclaimer.
     4. *Dining Atmosphere:* Authentic photographs of the Main Dining Pavilion, Veranda & Forest-Edge Seating, Artisanal Buffet, and Evening Alfresco Patio.
     5. *Action CTAs:* Seamless "Explore Dining Packages" and "Plan Your Stay" simulator hooks.

3. **100% Verified Authentic Photographs (Zero Stock Photography):**
   - 50 official photos collected from official sources (`villas/`, `amenities/`, `dining/`, `events/`, `about/`, `gallery/`).
   - Official logos in header and footer preserved without distortion.
   - Zero stock or AI-generated imagery.

4. **100% Preserved Brand Information & Original Navigation:**
   - Preserves all 10 original website navigation items: `Login`, `Register`, `Home`, `Our Villas`, `Amenities`, `Food`, `Events`, `Life Styles`, `Location`, `Book Now`.
   - Authentic room rates: Royal Villa 1 & 2 (৳38,450), Presidential Villa 1 (৳34,400), Presidential Villa 2 (৳32,140), Super Luxury (৳30,900), Luxury Villa (৳25,790 - ৳28,200), Deluxe Villa (৳22,450 - ৳24,650).
   - Verified statutory charges: 10% Service Charge + 15% VAT on Rent.
   - Check-in: 1:00 PM | Check-out: 11:00 AM.
   - Verified 5 hotlines: `01766668475` (Primary), `01766668415`, `01766668442`, `01766668446`, `01766668476`.
   - Verified physical addresses: Talepabad, Kalmegha, Gazipur (Resort) and House 10/C, Rd 95, Gulshan-2, Dhaka (Corporate Head Office).

4. **3-Page Presentation Scope:**
   - **Page 1: Homepage (`/`):** Editorial hero with availability checker, "Luxury in the Forest" narrative, curated villa preview, 6-card asymmetric amenities section, food menu board with course previews, interactive photo gallery lightbox, and Google Maps location guide.
   - **Page 2: Our Villas (`/villas`):** Filterable villa fleet (All, Royal, Presidential, Luxury, Deluxe) with specs (sq. ft., bedroom count, guest capacity, pricing), photo galleries, and interactive Villa Detail modal.
   - **Page 3: Book Now Simulator (`/booking`):** Complete 3-step reservation flow calculating real night rates, taxes (10% Service, 15% VAT), add-on selections (24-hr jacuzzi, lakeside BBQ), and generating an itemized printable Digital Reservation Voucher with reference code (`KM-2026-XXXX`).

---

## 🚀 Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Local Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

---

## 📂 Key Architecture

- `src/data/resortData.ts`: Central verified data layer containing all 11 villas, dining menus, amenities, and contact records.
- `src/components/Navbar.tsx`: Sticky luxury header with top utility bar, official logo, and all 10 preserved navigation items.
- `src/components/Footer.tsx`: Completely redesigned 4-column architectural footer with verified addresses, hotlines, and published policies.
- `src/components/VillaDetailModal.tsx`: High-resolution gallery and specification drawer for deep villa inspection.
- `src/components/GalleryLightbox.tsx`: Full-screen keyboard-navigable image viewer for resort grounds.
- `src/components/WhatsAppConcierge.tsx`: Understated floating concierge widget connecting to resort hotline `+8801766668475`.
- `src/components/DemoNoticeBanner.tsx`: Professional presentation badge clearly indicating demo status.

