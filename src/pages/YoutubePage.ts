import { Page, Locator } from '@playwright/test';
import { VideoStats } from '../types/types';


function cleanAndParseNumber(text: string): number {
  const cleanedText = text.replace(/[^\d]/g, '');
  return parseInt(cleanedText, 10);
}

export class YouTubeVideoPage {
  readonly page: Page;

  readonly title: Locator;
  readonly banner: Locator;
  readonly views: Locator;
  readonly likesText: Locator;
  readonly likesButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.title = page.locator(
      "//h1[contains(@class, 'ytd-watch-metadata')]//yt-formatted-string"
    );

    this.banner = page.locator(
      "//div[contains(@class, 'style-scope ytd-watch-metadata') and contains(@id, 'bottom-row')]"
    );

    this.views = page.locator("//yt-formatted-string[@id='info']//span[1]");

    this.likesText = page.locator(
      "//button[contains(@aria-label,'like')]//span[contains(@class, 'yt-spec-button-shape-next__button-text-content')]"
    );

    this.likesButton = page.locator("//button[contains(@aria-label,'like')]");
  }

  async goto(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async getVideoStats(): Promise<VideoStats> {
    await this.title.waitFor();

    const title = await this.title.innerText();

    await this.banner.click();

    await this.views.waitFor({ state: 'visible' });

    const viewsText = await this.views.innerText();

    const views = cleanAndParseNumber(viewsText);
    
    let likes: number | string = 'N/A';
    if (await this.likesText.count()) {
      const likesRawText = await this.likesText.first().innerText();
      likes = cleanAndParseNumber(likesRawText);
    } else if (await this.likesButton.count()) {
      const aria = await this.likesButton.first().getAttribute('aria-label');
      if (aria) {
        likes = cleanAndParseNumber(aria);
      }
    }

    return { title, views: String(views), likes: String(likes) };
  }
}