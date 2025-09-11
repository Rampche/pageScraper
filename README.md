📊 YouTube Video Stats Scraper
This is an automation project built with Playwright and TypeScript to collect and process video statistics from YouTube, such as title, view count, and likes.

The project is designed to be executed in a CI/CD pipeline, allowing for automated and recurring data collection.

🚀 How to Use
Prerequisites
Make sure you have Node.js installed on your machine.

💻 Installation
Clone this repository:

Bash

git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
cd YOUR_REPOSITORY
Install the project dependencies:

Bash

npm install
Install the browsers required by Playwright:

Bash

npx playwright install
▶️ Running the Script
To run the automation locally, use the following command:

Bash

npx playwright test
The script will navigate to the configured video URL and print the statistics (title, views, and likes) to the console.

⚙️ Project Structure
src/pages/YouTubeVideoPage.ts: Contains the automation logic and element selectors for the YouTube page.

tests/youtube.spec.ts: The main test file that orchestrates the navigation and data collection.

playwright.config.ts: The Playwright configuration file.

💡 Next Steps (in development)
This project is planned to be expanded with the following features:
- Database Integration: Adding a layer to persist the collected data in a relational database (PostgreSQL, MySQL etc.).
- CI/CD Pipeline: Setting up a workflow (like GitHub Actions) to run the script on a scheduled and automated basis.
- Allow the automation to receive a list with the video links and scrape each one of them.
