import { Analytics } from '@vercel/analytics/next';

const endpoint = '/location/_vercel/insights';

export default function WebAnalytics() {
  return <Analytics scriptSrc={`${endpoint}/script.js`} endpoint={endpoint} viewEndpoint={`${endpoint}/view`} eventEndpoint={`${endpoint}/event`} sessionEndpoint={`${endpoint}/session`} />;
}
