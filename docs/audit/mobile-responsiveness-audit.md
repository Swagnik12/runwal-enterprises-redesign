# Mobile Responsiveness Audit — Runwal Enterprises

| Field | Value |
| --- | --- |
| Audit date | 2026-12-07 |
| Site audited | `https://runwalenterprises.com/` |
| Requested domain | `https://www.runwal.com/` (inaccessible — see §2) |
| Viewports | 390×844, 375×812, 768×1024 (portrait) |
| Method | Headless Chrome via CDP with exact CSS viewport emulation; DOM measurement with `getBoundingClientRect()` / `getComputedStyle()`; full-page and module screenshots |
| Status | Evidence collection complete. Report written from collected evidence only. No new site inspection was performed for this report. |
| Code impact | None. No application source files were modified and no dependencies were installed. |

---

## 1. Executive summary

The site is technically responsive at the page level: the viewport meta tag is correct, the document width never exceeds the viewport on any of the 11 audited routes at 390, 375, or 768 px, and content reflows into a single column on phones. However, the mobile experience has several high-impact defects:

1. **The homepage hero causes a very large layout shift.** At 390×844 the hero starts about 150 px tall and later settles at 390×682.5 px after the video loads — roughly **532 px of vertical movement** — pushing all below-the-fold content down after first paint.
2. **Project filters are functionally unreliable.** At 390 px, choosing “Commercial” leaves all **26 cards** visible and removes the Configuration filter. Cold URL loads and in-session navigation produce contradictory filter states, so deep links cannot be trusted.
3. **Most interactive controls are smaller than a 44×44 px touch target.** Menu rows are 20–36 px high, filter boxes are 20 px high, detail tabs are 24–34 px high, section CTAs are 28 px high, banner CTAs are 36 px high, slider arrows are 35×35 px, and the enquiry close button is 36×36 px.
4. **The mobile form will trigger iOS input zoom.** All text inputs use 14 px type and are only 32–37 px high; the consent checkbox is 13×13 px. The only submit button is 36 px high.
5. **The mobile menu is a deep, scroll-dependent 3-level accordion.** “Our Projects” expands to 724 px and makes the menu content 915 px tall inside a 790 px viewport, requiring an internal scroll with no persistent context.
6. **At 768 px, fixed right-edge “ENQUIRE NOW” and “DOWNLOAD BROCHURE” tabs sit 2 px outside the viewport** and are only 32 px wide. The phone bottom-nav trigger also sits in a crowded bottom-right corner.
7. **Detail-page section tabs scroll horizontally with no visible affordance.** The Altitude tab list is 506 px wide inside a 350 px window at 390, and 7 Mahalaxmi’s is 716 px wide inside 350 px. Hidden tabs are easy to miss.
8. **The footer is 1,760 px tall on phones** and stacks eight full-width columns despite `is-6-mobile`, producing a long, undifferentiated link wall (50 links).

The strongest existing behaviours are: no horizontal page overflow, correct viewport meta, sticky detail anchors that land just below the header/nav (≈102.5–102.9 px), large FAQ rows (64–84 px), 44×44 px lightbox close, 50×50 px gallery/play buttons, and a homepage footer that clears the fixed bottom nav by about 27 px at maximum scroll.

---

## 2. Site access and domain discrepancy

The requested production domain could not be audited:

- `https://www.runwal.com/` presents a TLS certificate with **`CN=apsltd.co.in`**, not a certificate valid for `runwal.com`.
- HTTPS responds with a **302 redirect to `https://www.apspvt.com`**.
- HTTP returns **“Access to this page is restricted.”**
- The in-app browser fails with **`ERR_CERT_COMMON_NAME_INVALID`**.

Because of this, the branded site at **`https://runwalenterprises.com/`** was audited as the original site. Its homepage title is:

> Runwal Enterprises | Building Communities Through World-Class Developments

**This domain discrepancy must be confirmed with the client before redesign handoff.** The audit findings describe `runwalenterprises.com`; they may not apply to whatever is ultimately served at `runwal.com`.

---

## 3. Scope, method, and limitations

### 3.1 Viewports

| Label | CSS viewport | Class |
| --- | --- | --- |
| Phone (large) | 390×844 | Modern iPhone-class portrait |
| Phone (small) | 375×812 | Smaller iPhone-class portrait |
| Tablet portrait | 768×1024 | Small tablet / large foldable portrait |

Exact CSS viewport emulation was used. No device pixel ratio, user-agent, network throttling, or touch-event emulation was applied beyond the viewport.

### 3.2 Audited routes

All 11 routes below were audited at page level at all three viewport sizes (33 page loads total).

| # | Key | URL | Page title |
| --- | --- | --- | --- |
| 1 | Home | `https://runwalenterprises.com/` | Runwal Enterprises \| Building Communities Through World-Class Developments |
| 2 | About | `https://runwalenterprises.com/about-us` | About Us: The Story Behind Runwal Enterprises |
| 3 | Projects | `https://runwalenterprises.com/our-projects` | Explore Runwal Enterprises Real Estate Projects |
| 4 | Residential listing | `https://runwalenterprises.com/our-projects?projecttype=residential` | Explore Runwal Enterprises Real Estate Projects |
| 5 | Retail listing | `https://runwalenterprises.com/our-projects?projecttype=retail` | Explore Runwal Enterprises Real Estate Projects |
| 6 | Commercial listing | `https://runwalenterprises.com/our-projects?projecttype=commercial` | Explore Runwal Enterprises Real Estate Projects |
| 7 | Altitude detail | `https://runwalenterprises.com/projects-detail/altitude` | Runwal Altitude, Luxury Apartments in South Mumbai \| Official |
| 8 | 7 Mahalaxmi detail | `https://runwalenterprises.com/projects-detail/7-mahalaxmi` | 7 Mahalaxmi \| Buy 2, 3 & 4 BHK homes at Mahalaxmi in South Mumbai |
| 9 | Fifth Avenue detail | `https://runwalenterprises.com/retail-detail/fifth-avenue` | Buy Offices & Commercial Shops in Dombivli at Fifth Avenue |
| 10 | Runwal BKC detail | `https://runwalenterprises.com/commercial-detail/runwal-bkc` | Buy Offices & Commercial Space in BKC at Runwal BKC |
| 11 | Runwal Commerz detail | `https://runwalenterprises.com/commercial-detail/runwal-commerz` | Buy Offices & Commercial Space in Kanjurmarg at Runwal Commerze |

### 3.3 Coverage matrix

| Area | 390 | 375 | 768 | Evidence level |
| --- | --- | --- | --- | --- |
| Page load, full-page render, DOM scan | Yes | Yes | Yes | All 11 routes |
| Header, menu, bottom nav | Yes | Yes | Yes | Home |
| Hero video and homepage carousel | Yes | Basic | Basic | 390 full interaction; 375/768 page-level |
| Listing cards and filter UI | Yes | Page-level | Page-level | Full filter interaction only at 390 |
| Filter URL/deep-link behaviour | Yes | No | No | 390 only |
| Detail banner, sticky nav, tabs | Yes | Basic | Basic | 390 full; anchors measured at 390 |
| Gallery / lightbox | Yes | No | No | Altitude, 7 Mahalaxmi, Fifth Avenue at 390 |
| About sliders and sections | Yes | Page-level | Page-level | 390 module audit |
| Enquiry modal | Yes | Yes | Yes | Home |
| Footer and bottom-nav clearance | Yes | Yes | Basic | 390 and 375 measured; 768 page-level |

### 3.4 Method and evidence conventions

- Measurements are CSS pixels taken from the live DOM.
- Screen coordinates are viewport-relative unless labelled as document/scroll positions.
- “Visible” means the element has a non-zero rendered box and is not `display:none` / `visibility:hidden`.
- Screenshots are evidence artifacts. Because the interface could not be visually inspected directly, conclusions rely on DOM geometry, computed styles, and recorded interaction state.
- In-app browser tooling did not provide viewport emulation, so headless Chrome CDP was used for exact widths.
- No source-code analysis was performed; the audit describes runtime rendering only.

### 3.5 Limitations

- Runtime layout can differ on real iOS/Android browsers, especially around `100vh`, safe areas, dynamic browser chrome, and video autoplay.
- Only portrait viewports were tested. Landscape, split-screen, and foldable postures were not.
- 390 px received the deepest interaction testing. 375 and 768 received page-level and navigation checks, not every module interaction.
- Form submission, analytics, and backend behaviour were not exercised.

---

## 4. Global layout and typography

### 4.1 No horizontal page overflow

`document.scrollWidth` equalled the viewport width on **all 11 routes at all three widths**:

| Width | `scrollW` | Page overflow |
| --- | --- | --- |
| 390 | 390 | None |
| 375 | 375 | None |
| 768 | 768 | None |

At 768, a fixed right-edge enquiry tab extends to `right=770` (2 px past the 768 px viewport), and on detail pages a brochure tab extends to `right=770.4`. These are fixed overlays, not document overflow; they do not create a horizontal scrollbar but are partially clipped.

### 4.2 Page heights

Full document heights in CSS px:

| Route | 390×844 | 375×812 | 768×1024 |
| --- | ---: | ---: | ---: |
| Home | 3,551 (up to 4,464 after video settle) | 3,900 | 4,468 |
| About | 7,468 | 7,569 | 8,400 |
| Projects (all) | 13,729 | 13,327 | 7,690 |
| Residential listing | 9,013 | 8,776 | 5,593 |
| Retail listing | 4,678 | 4,591 | 3,446 |
| Commercial listing | 4,678 | 4,591 | 3,446 |
| Altitude | 6,926 | 6,865 | 7,332 |
| 7 Mahalaxmi | 8,627 | 8,621 | 9,483 |
| Fifth Avenue | 8,793 | 8,751 | 8,777 |
| Runwal BKC | 4,733 | 4,660 | 5,035 |
| Runwal Commerz | 3,655 | 3,636 | 4,162 |

Observations:

- The unfiltered projects page is extremely long on phones: **13,729 px at 390**, about 16.3 viewport heights.
- At 768 the listing becomes two-up, cutting the projects page to 7,690 px.
- Detail pages remain 6,900–9,500 px tall at every width, so the sticky section nav is important for orientation.
- The About page grows at 768 because its two-column content reflows into a long single column.

### 4.3 Typography

| Property | 390 | 375 | 768 |
| --- | --- | --- | --- |
| Body font | Jost | Jost | Jost |
| Body size | 14px | 14px | 16px |
| H1 size | 26px | 26px | 32px |
| Meta viewport | `width=device-width, initial-scale=1` | same | same |

The 14 px mobile body size is workable for secondary text but is below the 16 px threshold commonly recommended for comfortable reading. Project status labels are **10 px** (`ONGOING` / `COMPLETED`), which is too small for a key decision attribute.

Sub-12 px text instances recorded at 390:

| Page | Count |
| --- | ---: |
| Projects | 20 |
| Residential listing | 15 |
| Retail listing | 5 |
| Commercial listing | 5 |
| Altitude | 3 |
| 7 Mahalaxmi | 3 |

These counts include 10 px status tags and configuration labels. Contrast and legibility of these labels were not formally measured.

---

## 5. Navigation and chrome

### 5.1 Header

| Property | 390 | 375 | 768 |
| --- | --- | --- | --- |
| Header height | 52 px | 52 px | 82 px |
| Position / z-index | fixed / 9999 | fixed / 9999 | fixed / 9999 |
| Logo link | 114.1×40 at x=20, y=6 | Similar | Larger header |
| “ENQUIRE NOW” header CTA | 120.7×30 at x=249.3, y=11 | Similar | Hidden |
| `#menu-trigger` | `display:none`, 0×0 | `display:none`, 0×0 | 40×40 at x=708, y=21 |
| `#menu-trigger-responsive` | 40×40 at x=335, y=764 | 40×40 at x=320, y=732 | `display:none` |
| Fixed right-edge enquiry tab | None | None | 32×148 at x=738, y=438, `right=770` |

Issues:

- The mobile header CTA is only **30 px high**.
- At 768 the header has no inline enquiry CTA; the replacement is a **32 px-wide vertical tab that extends 2 px beyond the viewport**. It is visually narrow and partially clipped.
- On detail pages at 768, a second fixed brochure tab (32×211.3) stacks below the enquiry tab at y=516.4, also ending at `right≈770.4`.
- The phone bottom-right menu trigger (40×40) sits above the bottom nav and horizontally ends 15 px before the “Contact Us” link ends. It overlaps the nav band vertically (trigger y=764–804; nav y=781–844) but not the Contact link itself. The corner is crowded.

### 5.2 Bottom navigation (phones only)

| Property | 390 | 375 |
| --- | --- | --- |
| Bar rect | 390×63 at y=781 | 375×63 at y=749 |
| Hidden at 768 | — | Yes |
| Items | Home, Projects, About Us, Contact Us | Same |
| Item boxes | 32×52, 38×52, 45.8×52, 53.6×52 | Similar |
| Item x positions | 20, 95.5, 177, 266.4 | Similar |

The bar is 63 px tall and its links are 52 px tall, so vertical target size is good. However, each link is only **32–54 px wide**, and the four items occupy a small portion of the bar, leaving large dead zones between them. The labels are small (H5, 20 px box). The bar competes with the separate 40×40 menu trigger in the same bottom-right region.

### 5.3 Mobile menu and 3-level accordion

Opening state:

| Property | 390 | 375 | 768 |
| --- | --- | --- | --- |
| Menu rect | 390×792 at y=52 | 375×760 at y=52 | 768×966 at y=82 |
| Internal scroll | `scrollH=790`, `clientH=790` | Fits | Fits |
| Link count | 29 | 29 | 29 |
| Top-level row | 358×20 | ~343×20 | Wider |
| Nested row | 358×36 or 328×36 | ~343/313×36 | Wider |

The menu is a **three-level accordion**:

- Level 1: Home, About Us, Our Projects, etc.
- Level 2: for “Our Projects” — Residential Projects, Retail Projects, Commercial Projects.
- Level 3: for a group — Ongoing, Completed, then individual projects.

Measured expansion at 390:

| Action | Result |
| --- | --- |
| Open “About Us” | 216 px panel; six 36 px rows |
| Open “Our Projects” | 110 px panel; 18 links total |
| Open “Residential Projects” | Group height 110 px |
| Open “Retail Projects” | Group height 110 px |
| Open “Commercial Projects” | Group height 180 px; 4 links |
| Open “Ongoing” under Residential | Menu content grows to 724 px |
| Fully expanded menu | `scrollH=915` vs `clientH=790`; 125 px internal scroll required |

The last expanded item remains reachable after scrolling 125 px, so this is not clipping. The usability problem is **depth and context**: the user must expand three levels inside an overlay and scroll internally, with no persistent breadcrumb or back control. Menu rows are only 20 px (level 1) or 36 px (nested) high.

### 5.4 Tablet navigation

At 768 the menu is a full-height 768×966 overlay starting at y=82. The desktop-style `#menu-trigger` is 40×40 at x=708. There is no bottom nav. The menu rows are wider and easier to hit than on phones, but the same three-level accordion structure applies.

---

## 6. Homepage

### 6.1 Hero video and layout shift

| Property | 390 | 768 |
| --- | --- | --- |
| Video source | `400x700-M.mp4` | `768x768-T.mp4` |
| Intrinsic size | 400×700 | 768×768 |
| Rendered size after settle | 390×682.5 | 768×768 |
| Initial hero section height | ≈150 px at y=52 | — |
| Layout shift | ≈532 px | — |
| Duration / state | 97 s; muted, loop, `playsInline`; empty `poster` | Same controls |
| Observed autoplay | `paused=false`, `currentTime≈3.82`, `playResult="played"` in one run; another run recorded it as paused | — |

The hero does not reserve its final aspect ratio before the video metadata/paint. At 390 it initially occupies about 150 px and later grows to 682.5 px, moving everything below it by roughly **532 px**. This is a severe cumulative layout shift and will also move any tap target the user is aiming at.

Autoplay behaviour is inconsistent between runs and should not be relied on. The video has no poster image, so the first paint is either blank or a low-height placeholder.

### 6.2 Homepage project carousel

| Property | 390 | 375 | 768 |
| --- | --- | --- | --- |
| Slide width | 350 px | 350 px | 350 px |
| Track scroll width / client width | 4,050 / 350 | 4,050 / 350 | — |
| Slide wrappers | 13 | 13 | 17 |
| Card size | 350×407 | 335×392 | 342×400 |
| Arrows | 35×35 | 35×35 | 35×35 |
| Pagination | None observed | None | None |
| Loop | Yes | Yes | Yes |

The carousel uses cloned slides and loops. There is no pagination or progress indicator, so the user cannot tell how many projects exist or where they are. Arrows are 35×35 px. Cards are large and readable, but the 350 px slide width leaves only 20 px side gutters at 390.

---

## 7. Project listings and filters

### 7.1 Cards and layout

| Property | 390 | 375 | 768 |
| --- | --- | --- | --- |
| Columns | 1 | 1 | 2 |
| Cards (unfiltered) | 26 | 26 | 26 |
| Card size | 350×407 | 335×392 | 342×400 |
| Page height | 13,729 | 13,327 | 7,690 |
| Residential cards | 15 | 15 | 15 |
| Retail cards | 5 | 5 | 5 |

Status labels (`ONGOING` / `COMPLETED`) are **10 px**. The card stack is one-dimensional on phones; there is no compact list view, sort control, or result count near the top.

### 7.2 Filter controls

| Property | 390 | 375 | 768 |
| --- | --- | --- | --- |
| Select2 box | 363×20 | 348×20 | ≈358×20 |
| Options | 363×32 each | ~348×32 | ~358×32 |
| Filters | Property, Location, Configuration, Construction Status | Same | Same |

The visible filter boxes are only **20 px high**. The dropdown options are 32 px high. Both are below the 44 px touch-target guideline. The controls are rendered by Select2, so the visible box is not a native `<select>`; accessibility semantics were not verified.

### 7.3 Filter UI defect at 390

Interaction evidence (`filtertest-390.json`):

- Before: 26 cards visible; four filters including “Select Configuration”.
- Open Property filter; options: Select Property, Residential, Commercial, Retail.
- Choose **Commercial**.
- After:
  - Visible label becomes “Commercial”.
  - **All 26 cards remain visible.**
  - Page height becomes **13,662 px**.
  - **The Configuration filter disappears**, leaving only Commercial, Select Location, and Select Construction Status.
  - `cardsVisible=26`, `cardsTotal=52` (the DOM contains duplicated/hidden card nodes).

This is a functional conversion blocker: the primary listing filter does not filter, and the available filter set changes unexpectedly.

### 7.4 Filter URL and deep-link inconsistency

Filter state is **nondeterministic between cold URL loads and in-session navigation**. Do not treat the following as a stable mapping:

| URL | Cold-load observation | Separate in-session / matrix observation |
| --- | --- | --- |
| `/our-projects` | Default labels; 26 cards; height 13,729 | 26 cards |
| `?projecttype=residential` | Default labels; 26 cards; height 13,729 | “Residential”; 15 cards; height 9,013 |
| `?projecttype=retail` | Default labels; 26 cards; height 13,729 | “Retail”; 5 cards; height 4,678 |
| `?projecttype=commercial` | “Select Property”; **26 cards**; height 13,729 | “Retail”; **5 cards**; height 4,678 |
| `?projecttype=1` | “Select Property”; 26 cards | “Retail”; 5 cards |
| `?projecttype=2` | “Select Property”; 26 cards | “Retail”; 26 cards |
| `?projecttype=3` | “Select Property”; 26 cards | “Retail”; 5 cards |
| `?projectstatus=completed` | “Completed”; **2 cards** (R Galleria 1, R Galleria); height 3,385 | — |

Key conclusions:

- A cold load of `?projecttype=commercial` can show the default state with all 26 cards.
- The same URL can later show a “Retail” label with 5 retail cards.
- Numeric `projecttype` values do not map predictably to Residential/Retail/Commercial in cold loads.
- `?projectstatus=completed` produced a plausible 2-card result, but this does not validate the other filters.
- Because the label, card count, and URL can disagree, shared links and back/forward navigation are unreliable.

---

## 8. Project detail pages

### 8.1 Banner and CTAs

| Property | 390 | 375 | 768 |
| --- | --- | --- | --- |
| Banner section | 390×277.8 (Altitude), 390×394.5 (7 Mahalaxmi), 390×388.5 (Fifth Avenue) | Similar | — |
| Banner CTA | 350×36, 13 px | 335×36 | — |
| Section CTA | 135×28, 14 px | 135×28 | — |
| Media | Video (Altitude) / image (others) | — | — |

The 350×36 banner buttons are easy to find horizontally but only 36 px high. The 135×28 in-content CTAs are well below the touch-target minimum and are the main conversion actions inside sections.

### 8.2 Sticky section navigation

| Property | 390 | 375 | 768 |
| --- | --- | --- | --- |
| Nav height | 51 px | 51 px | 63.4 px |
| Sticky top | 52 px | 52 px | 82 px |
| Altitude tab list | 506 px scroll / 350 px client | 506 / 335 | 708 / 708 (fits) |
| 7 Mahalaxmi tab list | 716 px scroll / 350 px client | — | — |
| Visible affordance | None | None | None |

Anchor targets land at **top ≈102.5–102.9 px**, just below the 52 px header + 51 px nav (103 px). This offset is correct.

Problems:

- On Altitude at 390, the tab list is **156 px wider** than its window; on 7 Mahalaxmi it is **366 px wider**.
- There is no fade, arrow, scrollbar, or partially visible tab to signal horizontal scrolling. Users may never discover “Gallery”, “Walkthrough”, or “Partners Speak”.
- Tabs are 24–34 px high and sit in a 51 px bar, so the tappable area is small.

### 8.3 Configuration, amenities, and floor plans

| Element | Measurement |
| --- | --- |
| Amenities tab strip | 260×34 at x=65 |
| Amenity tabs | 121–124×24–34; text 14/16 px |
| Unit plan tab | 68.1×24 |
| Location tabs | 62×24, 91.9×24, 111×24 |
| Floor-plan frame | 364×205.6 |
| Floor-plan image | 362×203.6 |
| Floor-plan CTA | 135.3×28 |
| Gallery tile (Altitude) | 350×254.6; image 346×194.6; caption 56 px |
| Gallery tile (Mahalaxmi) | 350×198.6; image 346×194.6 |
| Gallery zoom button | 50×50 |
| Lightbox close | 44×44 |
| Lightbox image | 390×271 |

The floor-plan images are legible in size but the only action is a 28 px-high CTA. Amenities tabs are short (24 px) and tightly packed, with duplicate 14/16 px text nodes in the DOM.

### 8.4 Gallery and lightbox

- Altitude: 8 gallery tiles; three stacked tiles at 350×254.6 with ≈56 px captions; 50×50 zoom buttons.
- 7 Mahalaxmi: 4 gallery tiles at 350×198.6 with 50×50 plus buttons.
- Fifth Avenue: 3 gallery tiles at 350×254.6 with 50×50 zoom buttons.
- Lightbox: full-screen 390×844; close 44×44 at top-right; image 390×271; no caption content recorded.

The lightbox close and gallery zoom buttons meet the 44 px target. The gallery itself is a long vertical stack with no counter or swipe affordance.

### 8.5 7 Mahalaxmi page specifics

| Element | Measurement |
| --- | --- |
| Walkthrough image | 350×196.9 with 50×50 play button |
| Testimonial card | 350×246.9; text 14 px; looped slider |
| Testimonial arrows | 35×35 |
| FAQ items | 13 native `<details>` |
| FAQ summary | 308×64–84; 16 px text; 12 px padding |
| RERA block | 350×115 |
| RERA QR codes | 2 × 65×65 |
| RERA text | Tower 1 `PR1170002400011`; Tower 2 `P51900079270` |

The FAQs are one of the better mobile patterns on the site: native disclosure rows are 64–84 px high and use 16 px text. The 65×65 QR codes are small but scannable only if the user can zoom; no tap-to-enlarge behaviour was recorded.

---

## 9. About page

The About page is 7,468 px at 390 and 8,400 px at 768. Section heights at 390:

| Section | Height |
| --- | ---: |
| Our Legacy | 496.4 |
| Runwal Group | 1,097.2 |
| Board of Directors | 765 |
| Leadership Team | 717 |
| Vision / Mission / Values | 950 |
| About location map | 296.5 |
| Our Philosophy | 840 |
| Awards | 528 |

Slider measurements at 390:

| Slider | Slides | Slide size | Arrows | Pagination |
| --- | ---: | --- | --- | --- |
| Board of Directors | 7 | 350×600 | 2 × 35×35 | None |
| Leadership Team | 10 | 350×612 | 2 × 35×35 | None |
| Awards | 28 (including clones) | 350×338 | 2 × 35×35 | None |

Issues:

- The Leadership slider presents **10 slides** and the Awards slider **28 slides** with only 35×35 arrows and no pagination, progress, or counter.
- Portrait images are 350×350 and dominate each card.
- The location section is a **static map image 328×244.5**, not an interactive map; there is no recorded “Get directions” action.
- The Awards slider’s off-screen slides sit at large negative x positions, which is expected for a carousel but makes the DOM scan look clipped.

---

## 10. Forms, modals, and footer

### 10.1 Enquiry modal

| Property | 390 | 375 | 768 |
| --- | --- | --- | --- |
| Modal rect | 390×844 full-screen | 375×812 full-screen | 768×1024 |
| Close button | 36×36 at x=314, y=52.5 | 36×36 | 44×44 |
| Text inputs | 14 px; 32–37 px high | 14 px; 32–37 px | 16 px; 39 px |
| Submit | 302×36; 13 px | 302×36 | 38 px |
| Consent checkbox | 13×13 | 13×13 | Larger |
| Field width | 310 px | 310 px | — |

Issues:

- **iOS zoom risk:** all mobile text inputs are 14 px, below the 16 px threshold that prevents Safari from zooming the viewport on focus.
- The close button is 36×36 on phones, below 44×44.
- The consent checkbox is **13×13** with no measured enlarged hit area.
- The submit button is 36 px high.
- Inputs rely on placeholders; no persistent visible labels were recorded.
- The mobile number field is 37 px high but only 235.8 px wide because of a prefix control.
- No inline validation or error state was exercised.

### 10.2 Footer

| Property | 390 | 375 | 768 |
| --- | --- | --- | --- |
| Footer height | 1,760 px | 1,760 px | 1,437.8 px |
| Links | 50 | 50 | 50 |
| Column layout | 8 full-width columns (374/375 px) | Same | 2-up |
| Bottom-nav clearance at max scroll | 27.2 px | 27.1 px | No bottom nav |

At true maximum scroll on the homepage:

- 390: last “Sitemap” link bottom = 753.8; bottom-nav top = 781 → **27.2 px clearance**.
- 375: last “Sitemap” link bottom = 721.9; bottom-nav top = 749 → **27.1 px clearance**.
- Copyright at 375: y=639.9–659.9, above the nav.

The footer is **not obstructed** by the fixed bottom nav on the homepage. The problem is length and structure: eight `is-6-mobile` columns render at full width (374/375 px) and stack, producing a 1,760 px wall of 50 links. At 768 the same content becomes two-up and is 1,437.8 px tall.

---

## 11. Touch-target inventory

| Control | Measured size | Status |
| --- | --- | --- |
| Header “ENQUIRE NOW” | 120.7×30 | Fail (height) |
| Bottom-nav items | 32–53.6×52 | Fail (width) |
| Bottom-right menu trigger | 40×40 | Borderline |
| Menu level-1 row | 358×20 | Fail |
| Menu nested row | 328/358×36 | Fail |
| Filter box | 363×20 | Fail |
| Filter option | 363×32 | Fail |
| Detail section tab | 24–34 px high | Fail |
| Amenity tab | 121–124×24–34 | Fail |
| Banner CTA | 350×36 | Fail (height) |
| Section CTA | 135×28 | Fail |
| Slider arrow | 35×35 | Fail |
| Testimonial arrow | 35×35 | Fail |
| Modal close (phone) | 36×36 | Fail |
| Consent checkbox | 13×13 | Fail |
| Submit (phone) | 302×36 | Fail (height) |
| Gallery zoom | 50×50 | Pass |
| Walkthrough play | 50×50 | Pass |
| FAQ summary | 308×64–84 | Pass |
| Lightbox close | 44×44 | Pass |
| 768 right-edge enquiry tab | 32×148 (right=770) | Fail (width/clipping) |
| 768 right-edge brochure tab | 32×211.3 (right=770.4) | Fail (width/clipping) |

**Only the gallery/lightbox controls and FAQ rows consistently meet the 44×44 px guideline.** Nearly all primary navigation, filtering, and conversion controls fail it.

---

## 12. Key usability issues and severity

| # | Issue | Evidence | Severity |
| --- | --- | --- | --- |
| 1 | Homepage hero shifts ≈532 px after video load | Initial 150 px → 390×682.5 at 390; empty poster | Critical |
| 2 | Listing filter does not filter; Configuration filter disappears | 26 cards remain after selecting Commercial; height 13,662 | Critical |
| 3 | Filter deep links are nondeterministic | `?projecttype=commercial` → default/26 cards cold, Retail/5 cards in-session | Critical |
| 4 | Primary controls below 44×44 px | 20 px menu/filter rows; 28–36 px CTAs; 35 px arrows; 36 px modal close | High |
| 5 | Mobile form triggers iOS zoom; 13 px checkbox | 14 px inputs, 32–37 px high; 13×13 consent box | High |
| 6 | Three-level mobile menu requires internal scrolling | 724 px expanded content; 915 px inside 790 px; 29 links | High |
| 7 | Sticky detail tabs hide items with no affordance | 506/716 px lists inside 350 px | High |
| 8 | 768 right-edge CTA tabs are clipped and very narrow | 32 px wide, `right=770/770.4` | High |
| 9 | Footer is an undifferentiated 1,760 px link wall | 50 links; eight 374 px-wide columns | Medium |
| 10 | 10 px project status labels | 20 instances on projects; 15 on residential | Medium |
| 11 | Carousels lack pagination/progress | 13–28 slides; 35 px arrows only | Medium |
| 12 | Gallery is a long vertical stack with no counter/swipe cue | 8 Altitude tiles; 4 Mahalaxmi; 3 Fifth Avenue | Medium |
| 13 | Static About map is not actionable | 328×244.5 image; no directions action recorded | Low |
| 14 | Bottom-right menu trigger crowds bottom nav | 40×40 at 335,764 vs nav y=781; 15 px horizontal gap to Contact | Low |

---

## 13. Prioritized redesign recommendations

### P0 — Fix before launch

**P0.1 Reserve the hero’s final aspect ratio and eliminate the 532 px shift.**

- Wrap the hero in a container with `aspect-ratio: 400 / 700` on phones (and `768 / 768` at the tablet breakpoint), or set a min-height equal to the final rendered height.
- Use a poster image and `preload="metadata"`; do not let the section start at 150 px.
- Provide a static image fallback when autoplay is blocked or reduced motion is requested.
- Acceptance: CLS attributable to the hero ≤ 0.02; no below-the-fold movement after first paint; hero height stable at 390, 375, and 768.

**P0.2 Repair listing filters and deep links.**

- Make the filter state authoritative in the URL and rendered from that state on first load.
- Selecting Commercial must show only commercial cards, preserve the Configuration filter where valid, and update the result count.
- Normalize `projecttype` to named values only (`residential`, `retail`, `commercial`); do not expose numeric IDs.
- Add explicit empty states and a “Clear filters” action.
- Acceptance: label, URL, visible card count, and total count agree on cold load and after every change; back/forward restores the same result; `?projecttype=commercial` always shows the commercial set.

**P0.3 Bring all primary touch targets to at least 44×44 px.**

- Increase the hit area, not necessarily the visual size, for header CTA, bottom-nav items, menu rows, filter boxes/options, detail tabs, banner/section CTAs, slider arrows, modal close, checkbox, and submit.
- Add at least 8 px spacing between adjacent targets.
- Acceptance: every primary control has a ≥44×44 px interactive box at 390, 375, and 768; no two targets overlap.

**P0.4 Rebuild the enquiry form for mobile keyboards and touch.**

- Use 16 px input text; 44–48 px control heights; persistent labels above inputs; `inputmode="tel"` / `autocomplete` attributes.
- Make the consent row a 44 px-high label wrapping a larger checkbox.
- Make the close button 44×44; keep the submit action reachable above the keyboard.
- Add inline error text and a visible success state.
- Acceptance: focusing any input does not zoom the viewport on iOS; all fields and actions meet 44 px; errors are announced and visible.

**P0.5 Remove or redesign the 768 px right-edge CTA tabs.**

- Replace the 32 px-wide clipped tabs with a normal in-flow CTA or a bottom-fixed bar that stays fully inside the viewport.
- Ensure `right ≤ viewport width` at every breakpoint.
- Acceptance: no fixed element extends beyond the viewport at 768; CTA is at least 44×44 and fully visible.

### P1 — High-impact structural work

**P1.1 Flatten the mobile navigation.**

- Replace the three-level accordion with a two-level drill-down: top-level list → category page/panel with a visible Back control and section title.
- Use 44–56 px rows; keep the current section highlighted; trap focus; lock background scroll; close on route change.
- Acceptance: any project is reachable in ≤3 taps from opening the menu; no nested internal scroll is required to reach the last item at 390.

**P1.2 Make detail section tabs discoverable.**

- Add edge fades and a partially visible next tab, or replace the strip with a dropdown/segmented control on phones.
- Increase tab height to ≥44 px and auto-scroll the active tab into view.
- Acceptance: users can see that more sections exist without guessing; all 6–8 sections are reachable in one tap after opening the control.

**P1.3 Redesign carousels/sliders for orientation.**

- Add a counter (“3 / 13”), progress bar, or pagination dots; pause control for auto-advancing content; 44 px arrows; swipe and keyboard support.
- For the 28-slide Awards slider, use a grid or “View all” page instead of a long blind carousel.
- Acceptance: current position and total are always visible; arrows meet 44 px; swipe works.

**P1.4 Collapse the footer.**

- Fix the `is-6-mobile` behaviour so phone columns render two-up or as accordions, not eight full-width stacks.
- Group links under Residential, Commercial, About, Community, NRI, and Legal; keep the address and social links compact.
- Target ≤900 px footer height at 390.
- Acceptance: no full-width 374 px link column on phones; link groups are labelled and collapsible; bottom-nav clearance remains ≥24 px.

**P1.5 Raise the smallest type and verify contrast.**

- Move 10 px status tags to ≥12 px with a solid background; raise configuration labels similarly.
- Consider 15–16 px body text on phones.
- Run contrast checks on all text over imagery and brand colours.
- Acceptance: no essential label below 12 px; all text meets WCAG AA contrast (4.5:1 normal, 3:1 large).

**P1.6 Make the gallery and lightbox coherent.**

- Add a visible counter, swipe navigation, captions, and 44 px prev/next controls.
- Provide tap-to-enlarge for RERA QR codes and the static About map, or replace the map with an interactive map/directions link.
- Acceptance: gallery position is visible; all lightbox controls ≥44 px; QR codes can be enlarged.

### P2 — Quality and performance

**P2.1 Media performance.**

- Serve responsive `srcset`/`sizes`, lazy-load below-the-fold images, use modern formats, and set width/height or `aspect-ratio` on every image and video.
- Add a poster for the hero and preload only the first viewport asset.
- Measure LCP, CLS, and INP on a throttled 4G profile.

**P2.2 Interaction state and accessibility.**

- Add visible focus styles, keyboard traps for overlays, `aria-expanded` on accordions, and accessible names for icon-only controls.
- Respect `prefers-reduced-motion` for carousels, video, and fade sliders.
- Verify screen-reader order for the duplicated DOM card nodes.

**P2.3 Reduce page length and add wayfinding.**

- Add a result count, sort control, and sticky “Filters” button to the listing.
- Consider a compact card variant on phones to reduce the 13,729 px unfiltered page.
- Add a back-to-top or section progress indicator on 7,000–9,500 px detail pages.

---

## 14. Not inspected

The following were **not** audited and must not be treated as verified:

### Routes

- Awards, News, Events, Blogs, Customer Speak, Contact Us, NRI Corner, R Circle / Loyalty, Careers, Privacy Policy, Terms, Disclaimer, Sitemap, and any other sitemap route outside the 11 listed in §3.2.
- Project detail pages not listed in §3.2, including Runwal Woods, Runwal Garden City, Runwal Avenue, Runwal Pinnacle, Runwal Parkside, Runwal Meadows, Ivory, R Mall, R Galleria 1, R Galleria 2, Runwal Edge 1, Runwal Edge 2, Runwal Club, Runwal City Centre, Runwal Chestnut, Runwal Euphoria, Runwal Forests, Runwal Greens, and Runwal Bliss.
- Any staging, preview, CMS, or authenticated environment.

### Viewports and devices

- Widths below 375 px, including 320 and 360 px.
- Widths between 391 and 767 px, and above 768 px.
- Landscape orientation, split-screen, foldables, and tablet landscape.
- Real iOS Safari, Android Chrome, Samsung Internet, Firefox, or any physical device.
- Safe-area insets, notches, dynamic browser chrome, and on-screen keyboards in a real browser.

### Interactions and tests

- Filter interaction at 375 and 768 beyond page-level rendering.
- Menu, accordion, gallery, carousel, and modal interaction at 375 and 768 beyond basic navigation checks.
- Form submission, validation, error handling, success state, spam protection, and CRM integration.
- Brochure download, tel/WhatsApp links, video controls, map interaction, and QR scanning.
- Keyboard-only navigation, focus order, focus trapping, screen-reader announcements, and semantic audit.
- Colour contrast, text-over-image legibility, reduced-motion behaviour, and zoom/text-resize at 200%.
- Performance metrics (LCP, CLS, INP, TBT), network throttling, caching, and image weight.
- Analytics, cookies/consent, SEO metadata beyond page titles, and structured data.
- Cross-browser rendering differences.

---

## 15. Evidence index

All evidence is under `docs/screenshots/before/mobile/`.

### Page-level audits (all 11 routes × 3 widths)

| File | Contents |
| --- | --- |
| `pages-390-all.json` | Full DOM scan, page heights, headings, fonts, fixed elements, small targets, tiny text, scrollers, images/videos |
| `pages-375-all.json` | Same at 375×812 |
| `pages-768-all.json` | Same at 768×1024 |

### Full-page and top screenshots

Pattern: `page-<route>-<width>-full.png` and `page-<route>-<width>-top.png`.

Examples:

- `page-home-390-full.png`, `page-home-390-top.png`
- `page-about-375-full.png`, `page-about-375-top.png`
- `page-projects-768-full.png`, `page-projects-768-top.png`
- `page-projects-residential-390-full.png`
- `page-projects-retail-375-full.png`
- `page-projects-commercial-768-full.png`
- `page-altitude-390-full.png`
- `page-mahalaxmi-375-full.png`
- `page-fifth-avenue-768-full.png`
- `page-runwal-bkc-390-full.png`
- `page-runwal-commerz-375-full.png`

The same pattern exists for every route in §3.2 at 390, 375, and 768.

### Module and interaction evidence

| File | Contents |
| --- | --- |
| `modules-390-about.json` | About sections, Board/Leadership/Awards sliders, map, modal, footer |
| `modules-390-altitude.json` | Detail banner, tabs, sliders, gallery, floor plans, modal, lightbox |
| `modules-390-mahalaxmi.json` | Walkthrough, testimonials, 13 FAQs, RERA, gallery, modal, lightbox |
| `modules-390-fifth-avenue.json` | Retail detail sections, gallery, floor plans, modal, lightbox |
| `filtertest-390.json` | Filter UI defect: Commercial selection leaves 26 cards; Configuration disappears |
| `filtertest-390-commercial.png` | Screenshot of the failed filter state |
| `urlmatrix-390.json` | Filter URL matrix (in-session states) |
| `urlprobe-390-projecttype_commercial.json` | Cold-load failure for `?projecttype=commercial` |
| `urlprobe-390-projecttype_1.json`, `_2.json`, `_3.json` | Cold-load numeric filter probes |
| `bottomcheck-390-runwalenterprises.com.json` | Footer/bottom-nav clearance at max scroll |
| `bottomcheck-375-runwalenterprises.com.json` | Same at 375 |
| `navcheck-390.json`, `navcheck-375.json`, `navcheck-768.json` | Header, trigger, menu open/close, post-click state |
| `interact-390.json`, `interact-375.json`, `interact-768.json` | Video, menu, modal, footer interaction state |
| `submenu-390.json` | Three-level “Our Projects” accordion measurements |
| `submenu-390-*.png` | Accordion states: ongoing, residential, retail, commercial, scrolled |
| `anchor-390-7-mahalaxmi.json` | Sticky section nav and anchor landing positions |
| `menu-detail-390.json` | Nested menu DOM, expanded heights, menu scroll, bottom-nav overlap |
| `inspect-390-_responsive_bottom_sticky_menu.json` | Bottom-nav geometry and item widths |
| `inspect-375-_responsive_bottom_sticky_menu.json` | Bottom-nav geometry at 375 |
| `inspect-390-_menu_trigger_responsive.json` | 40×40 bottom-right trigger geometry and hit stack |
| `inspect-390-_ongoing_projects_splide.json` | Homepage carousel track/slide structure |
| `inspect-390-_select2_container.json` | Filter control geometry |
| `probe-390.json`, `probe-390-top.png` | Initial homepage probe |
| `domscan-390-about-us.json` | About DOM scan |
| `domscan-390-altitude.json` | Altitude DOM scan |
| `structure-390-projects.json` | Listing structure |
| `structure-390-altitude.json` | Altitude structure |

### Homepage state screenshots

- `home-390-hero.png`, `home-390-menu-open.png`, `home-390-menu-projects.png`, `home-390-menu-about.png`, `home-390-enquiry.png`, `home-390-footer.png`
- Equivalent `home-375-*.png` and `home-768-*.png` files.

### Module screenshots

- `modules-390-about-top.png`, `modules-390-about-modal.png`
- `modules-390-altitude-top.png`, `modules-390-altitude-modal.png`, `modules-390-altitude-lightbox.png`
- `modules-390-mahalaxmi-top.png`, `modules-390-mahalaxmi-modal.png`, `modules-390-mahalaxmi-lightbox.png`
- `modules-390-fifth-avenue-top.png`, `modules-390-fifth-avenue-modal.png`, `modules-390-fifth-avenue-lightbox.png`

### Menu and navigation screenshots

- `navcheck-390-after-click.png`, `navcheck-375-after-click.png`, `navcheck-768-after-click.png`
- `menu-390-projects-scrolled.png`
- `submenu-390-ongoing.png`, `submenu-390-residential.png`, `submenu-390-retail.png`, `submenu-390-commercial.png`, `submenu-390-scrolled.png`

---

## 16. Sign-off summary

- **Page-level coverage is complete** for the 11 routes in §3.2 at 390×844, 375×812, and 768×1024.
- **Deep interaction coverage is complete at 390** for navigation, homepage hero/carousel, filters, About sliders, detail galleries/lightboxes, the enquiry modal, and the footer.
- **375 and 768 coverage is page-level plus navigation**, not full module interaction.
- The largest redesign risks are the hero layout shift, broken/nondeterministic filters, undersized touch targets, the 14 px form inputs, and the deep accordion navigation.
- No application source files were modified; no dependencies were installed; no new browser inspection was performed for this report.
