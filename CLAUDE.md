@AGENTS.md

## Content changes: update facts → change → verify → deploy → verify again

Every change to public content (dates, organizers, sponsors, tracks, prizes, contacts) follows these steps, no exceptions:

1. **Facts first.** Update `FACTS` in `scripts/verify-site.mjs` to the new truth (required text, forbidden text) before touching pages.
2. **Change the site**, then `npm run build`.
3. **Verify locally:** `npx next start -p 3123` then `npm run verify -- http://localhost:3123`. Fix anything marked ✗.
4. **Deploy:** `npm_config_registry=https://registry.npmjs.org npx --yes vercel@latest --prod`
5. **Verify production:** `npm run verify`. Report the result to the user; never say "done" without a passing run.

Brand rule: the Shanghai co-organizer is 香港科技大学上海产教融合中心 / The Hong Kong University of Science and Technology Shanghai Center. Never name the university alone or abbreviate it (HKUST, 港科大) — in the site or in any promo copy written for this project. The script enforces this.
