# Basic HTTP Performance Testing with Grafana k6

A practical performance testing project using **Grafana k6** to evaluate HTTP response times, validate page availability, and generate performance reports for a personal website.

**Website:** [https://sugengkurniawan.web.id/](https://sugengkurniawan.web.id/)

## Project Overview

This project demonstrates basic HTTP performance testing using Grafana k6.

The objective is to evaluate HTTP response performance and validate the availability of selected pages on my personal website.

The tests cover three pages:
- Homepage
- Blog
- Article

Using Grafana k6, I created test scripts to send HTTP requests, validate response status codes, measure response times, and collect performance metrics.

The project also includes a custom HTML dashboard and PDF report to visualize and document the test results.

This is an introductory performance testing project focused on HTTP response time and basic response validation under low-load conditions.

## Tools & Technologies

### Performance Testing
- **Grafana k6** – HTTP performance testing and metrics collection.
- **JavaScript** – Writing and configuring k6 test scripts.

### Reporting & Visualization
- **HTML & CSS** – Building the performance test dashboard.
- **Chart.js** – Visualizing performance metrics.
- **html2canvas** – Capturing dashboard content for PDF export.
- **jsPDF** – Generating PDF performance reports.

### Test Environment
- **GitHub Pages** – Hosting the target website.
- **Visual Studio Code** – Test script development and project management.

## Test Scope

The tests cover three pages:

| Page | URL |
|---|---|
| Homepage | `/` |
| Blog | `/blog/` |
| Article | `/blog/python-excel-to-pdf-automation/` |

## Test Environment

| Configuration | Value |
|---|---|
| Virtual Users | 1 VU per isolated test |
| Test Duration | 20 seconds per page |
| Think Time | 2 seconds |
| Hosting | GitHub Pages |
| Testing Tool | Grafana k6 |

## Test Results

The recorded test results contain:

- **Total HTTP Requests:** 29
- **Failed Requests:** 0
- **Average Response Time:** 142.08 ms
- **Total Checks Passed:** 58
- **Total Checks Failed:** 0

All three tested pages returned HTTP 200 and passed the response body validation checks.

These values represent the recorded test run and are not a guarantee of future performance.

## Project Structure

```text
k6-portfolio/
├── scripts/
│   ├── load-test.js
│   ├── multi-page-test.js
│   └── single-page-test.js
├── reports/
│   ├── homepage-summary.json
│   ├── blog-summary.json
│   └── article-summary.json
├── screenshots/
├── report.html
├── README.md
└── .gitignore
```

## How to Run

Install Grafana k6 first.

Run the single-page test:

```bash
k6 run scripts/single-page-test.js
```

Run the multi-page test:

```bash
k6 run scripts/multi-page-test.js
```

Run the initial load test:

```bash
k6 run scripts/load-test.js
```

## View the HTML Report

Start a local web server from the project root:

```bash
python -m http.server 8000
```

Open:

```text
http://localhost:8000/report.html
```

The dashboard displays response-time metrics, page comparisons, and validation results. It also supports PDF export.

## Screenshots

The project includes visual evidence of the test results:

### Dashboard Overview

![Dashboard Overview](screenshots/dashboard-overview.png)

### Performance Comparison

![Performance Chart](screenshots/performance-chart.png)

### PDF Performance Test Report

The complete PDF report is available in the `reports/` directory.

[View PDF Performance Test Report](reports/k6-performance-test-report.pdf)

## Testing Limitations

The website is hosted on GitHub Pages, which serves static content through its hosting infrastructure and CDN.

Therefore, these tests measure HTTP response performance and basic availability. They do not measure backend processing, database performance, or real business transactions.

The test uses a low virtual-user count and is intended as a portfolio demonstration, not a high-load capacity or stress test.

## Key Learnings

Through this project, I gained practical experience in:

- Writing HTTP performance test scripts using Grafana k6.
- Configuring Virtual Users (VUs), test duration, and think time.
- Validating HTTP responses using k6 checks.
- Measuring response times using built-in and custom Trend metrics.
- Understanding performance metrics such as average response time and P95 latency.
- Comparing HTTP performance across multiple website pages.
- Generating JSON test summaries and building HTML/PDF performance reports.

  ## References

- [Grafana k6 Documentation](https://grafana.com/docs/k6/latest/)
- [Getting Started with k6](https://grafana.com/docs/k6/latest/get-started/)
- [HTTP Requests](https://grafana.com/docs/k6/latest/using-k6/http-requests/)
- [Checks](https://grafana.com/docs/k6/latest/using-k6/checks/)
- [Thresholds](https://grafana.com/docs/k6/latest/using-k6/thresholds/)
- [k6 Glossary](https://grafana.com/docs/k6/latest/reference/glossary/)

## Author

**Sugeng Kurniawan**

IT Professional | Full-Stack Development | QA Automation | Exploring AI Engineering

- Website: https://sugengkurniawan.web.id/
- GitHub: https://github.com/wawan95
- LinkedIn: https://linkedin.com/in/sugeng-kurniawan/
