import manual from '../data/reviews.json';
// Live Google reviews via Places API (New). Google returns at most 5 reviews.
export async function getReviews() {
  const id = process.env.GOOGLE_PLACE_ID, key = process.env.GOOGLE_API_KEY;
  if (id && key) {
    try {
      const r = await fetch(`https://places.googleapis.com/v1/places/${id}`, {
        headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'rating,userRatingCount,reviews' },
        next: { revalidate: 86400 }
      });
      if (r.ok) {
        const d = await r.json();
        const reviews = (d.reviews || []).filter(x => x.text?.text).map(x => ({
          name: x.authorAttribution?.displayName || 'Guest',
          rating: x.rating, text: x.text.text, when: x.relativePublishTimeDescription, src: 'Google'
        }));
        if (reviews.length) return { reviews, rating: d.rating, count: d.userRatingCount };
      }
    } catch (e) {}
  }
  return { reviews: manual, rating: null, count: null };
}
