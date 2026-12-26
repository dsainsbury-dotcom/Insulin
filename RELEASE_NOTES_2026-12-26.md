# ICR Meal Dashboard v2.11.4 – 26 December 2026

## Release v2.11.4 · 26 December 2026

Follow-up to v2.11.3: the compact CGM navigation now invokes the existing refresh button rather than a function outside its scope. Opening the CGM tab refreshes every live panel; unavailable data is not shown as zero. The uploaded review remains unchanged. No dose or data-storage changes. Rollback: `backup/pre-v2.11.4-cgm-navigation`.

# ICR Meal Dashboard v2.11.3 – 26 December 2026

Refreshed every dated CGM review section from the 90-day three-file review, with a single aggregate snapshot supporting the latest summary, goal references, learnt evidence, timeline and version. Live Nightscout cards refresh together on open/reconnect/resume and clearly report unavailable or stale history rather than displaying placeholder zeros. Historical review entries remain unchanged. The standard three-file review protocol is explicit in the UI. No insulin calculation, treatment setting, or Supabase data/schema change. Raw medical files remain private. Rollback: `backup/pre-v2.11.3-dec26-review`.

