#PulseHaus is a responsive website that helps visitors choose a marketing service, estimate campaign costs and prepare a project brief. It runs in the browser using HTML, CSS and vanilla JavaScript.



Quick start

Download and extract the repository or clone it with Git.

Open index.html in a modern browser. Keep the fonts/ folder and all other assets in place.

Select Free tools to explore the campaign planner.

No build step or package installation is required. The tools and file downloads work offline. Sending an inquiry requires a hosted site and an internet connection.

Plan a campaign

Find a service. Choose a business goal to see a recommended service and a metric to track. The nine services include paid advertising, local SEO, email marketing and landing page design.

Explore the portfolio. Filter campaigns by channel and open a case study to see its goal, strategy and example outcome.

Compare packages. Select Focus, Growth or Scale and enter monthly ad spend to see the combined cost in Pakistani rupees (PKR).

Prepare a brief. Attach the selected package and ROI estimate, enter project details and download a text file or send an inquiry.

PulseHaus is a fictional agency. The sample campaigns, growth figures and package prices illustrate how the website works.

Campaign studio

Tool

What you can do

ROI calculator

Estimate clicks, orders, revenue, cost per order, return on ad spend (ROAS) and marketing ROI.

UTM link builder

Add campaign tracking parameters while preserving existing unrelated query parameters and URL fragments.

SEO self-check

Review eight items manually and download the remaining tasks.

Content calendar

Generate seven days of post ideas for Instagram, LinkedIn or TikTok and export them as a CSV file.

Search preview

Preview a page title and meta description with live character counts.

Try the ROI calculator

Set the conversion rate to 4% and leave the other defaults unchanged.

Metric

Calculation

Result

Clicks

PKR 50,000 ÷ PKR 25 per click

2,000

Expected orders

2,000 × 4%

80

Revenue

80 × PKR 2,500

PKR 200,000

ROAS

200,000 ÷ 50,000

4×

Marketing ROI

((200,000 × 50%) − 50,000) ÷ 50,000

100%

The calculator uses gross margin and ad spend. It excludes agency fees and other overhead. Choose Use estimate in brief to capture the current results. Repeat this step after changing inputs to refresh the attached estimate.

Contact form setup

Before publishing a public repository, check the action attribute of the form with id="brief" in index.html. The recipient address is visible in the source. Use a dedicated business address or a FormSubmit endpoint identifier to avoid exposing a personal inbox.

Configure the recipient and host the site over HTTPS.

Submit a test inquiry and complete the activation step in the recipient inbox.

Send another test and verify that an email with the subject PulseHaus | New project inquiry arrives.

Send inquiry shares the form data and attached estimates with FormSubmit. Download brief creates a local text file without submitting the form.

Project structure

File

Purpose

index.html

Page content, navigation, dialogs and forms

style.css

Base layout, typography and responsive styles

studio.css

Service finder, pricing and campaign tools

design.css

Visual details, footer and typography adjustments

app.js

Navigation, case studies, ROI calculator and project brief

studio.js

Recommendations, package totals, marketing tools and exports

portrait.webp

AI-generated hero portrait

fonts/

Local Montserrat web fonts and SIL Open Font License
