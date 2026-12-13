// ============================================================
// DAILY REBUILD — keeps "Promoted" placements accurate
// ============================================================
// This is a Netlify Scheduled Function. Netlify runs it automatically
// on the schedule below (no setup needed beyond deploying this file),
// and every run triggers a fresh deploy of the site — which re-runs
// build/prerender.js. Since that script only shows a link in the
// "Promoted" strip while today is on or before its featuredUntil date,
// this is what makes an expired paid placement disappear from the
// homepage on its own, without ever needing a manual push.
//
// This function doesn't need to do anything itself other than exist
// and be scheduled — simply running triggers the rebuild.
// ============================================================

export default async () => {
  console.log("Daily rebuild triggered — re-running prerender.js to expire any Promoted placements past their date.");
  return new Response("ok");
};

export const config = {
  schedule: "0 7 * * *", // once a day, 7:00 UTC
};
