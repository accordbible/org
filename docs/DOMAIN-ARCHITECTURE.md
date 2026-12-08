# AccordBible Domain, GitHub & Routing Architecture

To avoid brand confusion with *Accordance Bible Software* (`accordancebible.com`) while unifying applications, translations, and open datasets, **AccordBible** uses a clear multi-hub architecture anchored by **`accord.bible`** and **`github.com/accordbible`**.

---

## Primary Hubs & Redirect Strategy

| Endpoint / Domain | Role | Routing / Action | Purpose |
| :--- | :--- | :--- | :--- |
| **`accord.bible`** | **Primary App & API Platform Hub** | Canonical `200 OK` (with `www.accord.bible` → `301` to apex) | The primary public face of the AccordBible Desktop, Mobile, Web, and API platform. Visually distinct from `accordancebible.com`. |
| **`github.com/accordbible`** | **Open Datasets, Tools & Code Hub** | Public GitHub Organization | Hosts Hebrew & Greek datasets, lexical/morphological corpora, developer tools, translation source texts, and app repositories. |
| **`accordbibletranslation.org`** | **Translation & Scholarship Portal** | Canonical `200 OK` | Dedicated home for the **Accord Bible Translation (`ABT`) / 同心聖經譯本**, prefaces, manuscript notes, and multilingual text releases. |
| **`accordbible.org`** | **Defensive & Institutional Redirect** | Permanent `301` redirect → `https://accord.bible` | Captures users typing `.org` out of habit and preserves non-commercial search equity. |
| **`accordbible.com`** | **Defensive Commercial-TLD Redirect** | Permanent `301` redirect → `https://accord.bible` | Captures users typing `.com` by muscle memory without fragmenting SEO. |
| **`biblemate.ai`** | **Legacy Brand Redirect** | Permanent `301` redirect → `https://accord.bible` | Preserves backward compatibility for legacy links and bookmarks from *BibleMate*. |

---

## Implementation Checklist

1. **SSL/TLS Certificates**: Ensure valid HTTPS certificates are active on every domain (`accord.bible`, `www.accord.bible`, `accordbible.org`, `accordbible.com`, `accordbibletranslation.org`, and `biblemate.ai`) so `301` redirects never trigger browser security warnings.
2. **Canonical Meta Tags**: Set `<link rel="canonical" href="https://accord.bible/..." />` across the main app pages, and `<link rel="canonical" href="https://accordbibletranslation.org/..." />` across the translation portal.
3. **Cross-Linking Across the Three Pillars**: Link clearly between **`accord.bible`** (Applications & APIs), **`github.com/accordbible`** (Datasets & Open Tools), and **`accordbibletranslation.org`** (Translations) in navigation bars, READMEs, and footers.
4. **Domain Auto-Renewal**: Keep multi-year registration or auto-renew active on `accord.bible` to safeguard against stricter `.bible` registry renewal windows.
