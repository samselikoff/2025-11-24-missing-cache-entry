Repro steps:

1. Run `npm run build && npm run start`
2. Visit http://localhost:3000/, note the random number
3. Click the link to Actions
4. Press Revalidate, then click Home link quickly (before ~2s)
5. Note new random number
6. Refresh the page

Expected: Random number is the same
Actual: Random number is different

The dynamic client nav (from the link click) is not sharing the same cache value as the prefetch or initial nav. (If you press Revalidate and wait for the prefetch to complete, or load the homepage in a new tab, they all agree.)
