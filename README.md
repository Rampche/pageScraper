# YouTube Video Scraper (Playwright)

This project provides a **Playwright-based scraper** to extract video statistics (title, views, and likes) from YouTube video pages.  
It is implemented in **TypeScript** and designed with clean abstractions using the **Page Object Model (POM)**.

---

## 📌 Features
- Navigate to a YouTube video URL.
- Extract:
  - **Title**
  - **Views (exact number)**
  - **Likes**
- Fallback handling for likes when YouTube hides the exact number.
- Utility function for parsing numeric values from formatted text.

---

## 🛠️ Tech Stack
- [Playwright](https://playwright.dev/) (browser automation)
- TypeScript

---

## 📂 Project Structure
src/
├── pages/
│ └── youtubeVideoPage.ts # Main page object for scraping video stats
├── types/
│ └── types.ts # Type definitions (e.g., VideoStats)
└── services/
└── ... # Future services can be added here

---

## 📖 Example Usage
```ts
import { test } from '@playwright/test';
import { YouTubeVideoPage } from './pages/youtubeVideoPage';

test('Scrape YouTube video stats', async ({ page }) => {
  const ytPage = new YouTubeVideoPage(page);

  await ytPage.goto('https://www.youtube.com/watch?v=YOUR_VIDEO_ID');

  const stats = await ytPage.getVideoStats();

  console.log(stats);
  // Example output:
  // { title: 'What is a vector database?', views: '14253', likes: '512' }
});

```
---

## 🚀 Getting Started
1. Clone this repository
bash
Copiar código
git clone https://github.com/your-username/your-repo-name.git
2. Install dependencies
bash
Copiar código
npm install
3. Run Playwright tests
bash
Copiar código
npx playwright test

---

## ⚠️ Notes
YouTube may change its HTML structure at any time, which can break selectors.

Views and likes are extracted as exact numbers (removing "K", "M", etc.).

If likes are hidden, the scraper attempts to read them from aria-label.

---

## 📄 License
This project is licensed under the MIT License.

---

💡 Next Steps (in development)
This project is planned to be expanded with the following features:
- Database Integration: Adding a layer to persist the collected data in a relational database (PostgreSQL, MySQL etc.).
- CI/CD Pipeline: Setting up a workflow (like GitHub Actions) to run the script on a scheduled and automated basis.
- Allow the automation to receive a list with the video links and scrape each one of them.
