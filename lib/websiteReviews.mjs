// Opinie Google wyświetlane na stronie. Dane synchronizuje Edge Function
// `sync-google-reviews` w projekcie DTMS platform; strona czyta je tylko z Supabase (anon, RLS).
const fields = ['id', 'author_name', 'rating', 'comment', 'reviewed_at', 'profile_photo_url'];

export const REVIEWS_LIMIT = 30;

export async function fetchWebsiteReviews(config, { signal, fetcher = fetch } = {}) {
  if (!config.url || !config.apiKey) throw new Error('Missing public reviews configuration');
  const url = `${config.url}/rest/v1/website_reviews?select=${fields.join(',')}&is_visible=eq.true&order=reviewed_at.desc,id.asc&limit=${REVIEWS_LIMIT}`;
  const response = await fetcher(url, { signal, cache: 'no-store', headers: { apikey: config.apiKey } });
  if (!response.ok) throw new Error('Cannot load reviews');
  const rows = await response.json();
  if (!Array.isArray(rows) || rows.some(row => !row
    || typeof row.id !== 'string'
    || typeof row.author_name !== 'string'
    || typeof row.comment !== 'string'
    || !Number.isInteger(row.rating) || row.rating < 1 || row.rating > 5
    || (row.profile_photo_url != null && typeof row.profile_photo_url !== 'string'))) {
    throw new Error('Invalid reviews response');
  }
  return rows;
}
