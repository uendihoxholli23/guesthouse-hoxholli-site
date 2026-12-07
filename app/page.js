import Site from '../components/Site';
import { getReviews } from '../lib/reviews';
import { getBooked } from '../lib/availability';
import { getLekRate } from '../lib/rate';
export const revalidate = 1800; // refresh reviews/calendars at most every 30 min
export default async function Page() {
  const [r, booked, rate] = await Promise.all([getReviews(), getBooked(), getLekRate()]);
  return <Site reviews={r.reviews} rating={r.rating} count={r.count} booked={booked} rate={rate} />;
}
