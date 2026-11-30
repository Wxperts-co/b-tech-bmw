# Owner Action Items & Content Confirmations (`docs/owner-todo.md`)

This document tracks items where owner confirmation, credentials, or assets are needed so no unverified claims or coordinates are invented.

## 1. Missing Business Data (For Schema & Social Links)
- **Shop Geo Coordinates (`GeoCoordinates`)**: Provide exact `latitude` and `longitude` for `7500 14th Ave #8, Sacramento, CA 95820` to populate `geo` in `lib/schema.ts` (`// TODO` marked).
- **Instagram URL**: Currently `href="#"` in `components/common/Footer.tsx` (`// TODO` marked).
- **YouTube URL**: Currently `href="#"` in `components/common/Footer.tsx` (`// TODO` marked).

## 2. Credentials & Compliance Copy Requiring Owner Confirmation
Please confirm the exact wording / license number if you want these retained or updated:
- **California BAR Certified / BAR Certified Shop**:
  - `components/common/Footer.tsx:134` — `California Bureau of Automotive Repair (BAR) Certified shop`
  - `components/inner-page/GalleryContent.tsx:138` — `California Bureau of Automotive Repair (BAR) Certified`
  - `data/services.json:290` (`exhaust-system-service`) — `BAR Certified Shop`
- **California Emissions Ready**:
  - `data/services.json:287` (`exhaust-system-service`) — `California Emissions Ready`

## 3. Service Content & Media Notes
- **Oil-Change Interval (`data/services.json` -> `oil-change-routine-maintenance`)**:
  - Currently states `"5,000 – 7,500 miles (or up to 10,000 miles depending on driving conditions)"` (`// TODO` marked in `ServiceDetailContent.tsx`). Confirm against BMW Condition-Based Service (CBS) intervals.
- **Mismatched Secondary Images on Service Pages** (preserved per no-visual-change rule; alt text updated to describe the actual image file):
  - `/services/oil-change-routine-maintenance`: `"When to Schedule an Oil Change?"` displays `/images/service/bmw-diagnostics.jpg` (diagnostic laptop). Supply an oil-service/odometer photo if desired.
  - `/services/exhaust-system-service`: `"When to Inspect Your BMW Exhaust?"` displays `/images/service/engine-repair.jpg` (engine bay). Supply an exhaust-inspection photo if desired.
- **Homepage Grid Card**: `"Electrical and Exhaust System Repair"` links to `/services/electrical-system-repair` (while `/services/exhaust-system-service` also has its own dedicated page).
- **Service-Specific FAQs**: Replaced generic repeated FAQs on `/services/[slug]` with tailored service-specific FAQs matching `FAQPage` JSON-LD. Review each service's Q&As in `data/services.json`.
- **Service Page "Why Choose BTECH BMW SERVICE?" Heading Cards**: The 4 summary cards (`BMW-Focused Expertise`, `Quality Parts & Fluids`, `Experienced Technicians`, `Convenient Scheduling`) intentionally have no body text to preserve the visual layout.

## 4. Legal Draft
- `/privacy-policy` (`components/inner-page/PrivacyPolicyContent.tsx`) is marked `DRAFT – have counsel review` in source comments. Have legal counsel review before launch.
