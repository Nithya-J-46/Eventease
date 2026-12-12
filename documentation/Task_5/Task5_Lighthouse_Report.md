# Task 5 Lighthouse Report

## Final production audit

- **Date:** 11 December 2026
- **Tool:** Lighthouse 13.8.0
- **Browser engine:** Chrome 158.0.8127.109
- **Target:** `http://127.0.0.1:4173/`, served by Vite preview from the production build
- **Mode:** Lighthouse default simulated mobile audit

| Category | Score |
|---|---:|
| Performance | 96/100 |
| Accessibility | 100/100 |
| Best Practices | 100/100 |
| SEO | 100/100 |

### Observed metrics

- First Contentful Paint: 0.8 s
- Largest Contentful Paint: 0.8 s
- Speed Index: 0.8 s
- Total Blocking Time: 220 ms
- Cumulative Layout Shift: 0
- Time to Interactive: 1.7 s
- Root document response time: 20 ms
- Total transferred page weight: 100 KiB

Lighthouse’s weighted Performance audits left Total Blocking Time as the only scored performance opportunity (220 ms; audit score 0.88). The other three categories scored 100. These are local lab measurements and may vary with machine load and browser version.

## Initial development-server audit

An initial Lighthouse run was also made against Vite’s development server at `http://127.0.0.1:5173/`. It scored Performance **80**, Accessibility **96**, Best Practices **100**, and SEO **83**. This is recorded separately because it audited the unbundled development server, not the production build. It reported contrast and card-link accessible-name issues, a missing meta description, and `/robots.txt` resolving to the development app HTML instead of valid crawler rules. The development run also reported a 5,347 KiB page and 29.9 s Time to Interactive; those dev-server figures are not the production result.

The identified contrast and accessible-name issues were corrected. The homepage metadata and `public/robots.txt` were added. The final production audit passed the related checks: color contrast, matching visible/accessibility names, meta description, and valid robots.txt.