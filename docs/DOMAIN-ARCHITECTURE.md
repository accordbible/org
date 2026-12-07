# AccordBible Domain & Routing Architecture

To avoid brand confusion with *Accordance Bible Software* (`accordancebible.com`) while capturing intuitive user traffic, **AccordBible** uses a clear four-domain architecture anchored by **`accord.bible`**.

---

## Domain Roles & Redirect Strategy

| Domain | Role | Routing / Action | Purpose |
| :--- | :--- | :--- | :--- |
| **`accord.bible`** | **Primary App & API Hub** | Canonical `200 OK` (with `www.accord.bible` → `301` to apex) | The primary public face of the AccordBible web, desktop, mobile, and API platform. Visually distinct from `accordancebible.com`. |
| **`accordbibletranslation.org`** | **Translation & Scholarship Portal** | Canonical `200 OK` | Dedicated home for the **Accord Bible Translation (`ABT`) / 同心聖經譯本**, prefaces, manuscript sources, and open-source text releases. |
| **`github.com/accordbible`** | **Open-Source Resources & Code Hub** | GitHub Organization | Central public repository hub hosting open-source **Bible datasets & resources** (Hebrew & Greek corpora, digital Bible tools), **applications** (Desktop/Mobile/Web/API), and **translations**. |
| **`accordbible.org`** | **Defensive & Institutional Redirect** | Permanent `301` redirect → `https://accord.bible` | Captures users typing `.org` out of habit and preserves non-commercial search equity. |
| **`accordbible.com`** | **Defensive Commercial-TLD Redirect** | Permanent `301` redirect → `https://accord.bible` | Captures users typing `.com` by muscle memory without fragmenting SEO. |
| **`biblemate.ai`** | **Legacy Brand Redirect** | Permanent `301` redirect → `https://accord.bible` | Preserves backward compatibility for legacy links and bookmarks from *BibleMate*. |

---

## Implementation Checklist

1. **SSL/TLS Certificates**: Ensure valid HTTPS certificates are active on every domain (`accord.bible`, `www.accord.bible`, `accordbible.org`, `accordbible.com`, `accordbibletranslation.org`, and `biblemate.ai`) so `301` redirects never trigger browser security warnings.
2. **Canonical Meta Tags**: Set `<link rel="canonical" href="https://accord.bible/..." />` across the main app pages, and `<link rel="canonical" href="https://accordbibletranslation.org/..." />` across the translation portal.
3. **Brand Distinction**: Pair **AccordBible** consistently with **`accord.bible`** and **同心聖經譯本 (`ABT`)** in page titles, app store listings, and repository headers so search engines index it distinctly from commercial Bible software.
4. **Domain Auto-Renewal**: Keep multi-year registration or auto-renew active on `accord.bible` to safeguard against stricter `.bible` registry renewal windows.
