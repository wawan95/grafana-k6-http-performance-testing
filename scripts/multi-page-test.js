import http from 'k6/http';
import { check, sleep, group } from 'k6';
import { Trend } from 'k6/metrics';

const BASE_URL = 'https://sugengkurniawan.web.id';
const homepageDuration = new Trend('homepage_response_time');
const blogDuration = new Trend('blog_response_time');
const articleDuration = new Trend('article_response_time');

export const options = {
  stages: [
    { duration: '10s', target: 1 },
    { duration: '10s', target: 3 },
    { duration: '10s', target: 0 },
  ],

  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1500'],
    checks: ['rate>0.99'],
  },
};

function testPage(path, pageName, durationMetric) {
  group(pageName, function () {
    const response = http.get(`${BASE_URL}${path}`, {
      tags: { page: pageName },
    });

    durationMetric.add(response.timings.duration);

    check(response, {
      [`${pageName}: status is 200`]: (r) => r.status === 200,
      [`${pageName}: response has body`]: (r) => r.body.length > 0,
    });
  });

  sleep(1);
}

export default function () {
  testPage('/', 'Homepage', homepageDuration);

  testPage('/blog/', 'Blog', blogDuration);

  testPage(
    '/blog/python-excel-to-pdf-automation/',
    'Python Excel to PDF Article',
    articleDuration
  );
}

export function handleSummary(data) {
  return {
    'reports/multi-page-summary.json': JSON.stringify(data, null, 2),
  };
}