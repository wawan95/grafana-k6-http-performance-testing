
import http from 'k6/http';
import { check, sleep } from 'k6';
import { Trend } from 'k6/metrics';

// Custom metric
const responseTime = new Trend('page_response_time');

// Pilih halaman yang akan diuji
const BASE_URL = 'https://sugengkurniawan.web.id';
const PAGE_PATH = '/blog/python-excel-to-pdf-automation/';
const PAGE_NAME = 'Article';

export const options = {
  vus: 1,
  duration: '20s',

  thresholds: {
    http_req_failed: ['rate<0.01'],
    checks: ['rate>0.99'],
  },
};

export default function () {
  const response = http.get(`${BASE_URL}${PAGE_PATH}`);

  responseTime.add(response.timings.duration);

  check(response, {
    [`${PAGE_NAME}: status is 200`]: (r) => r.status === 200,
    [`${PAGE_NAME}: response has body`]: (r) => r.body.length > 0,
  });

  sleep(2);
}

export function handleSummary(data) {
  return {
   'reports/article-summary.json': JSON.stringify(data, null, 2),
  };
}
