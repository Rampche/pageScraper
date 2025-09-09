import { Page, Locator } from '@playwright/test';
import { VideoStats } from '../types/types';

export class YouTubeVideoPage {
  readonly page: Page;

  readonly title: Locator;
  readonly banner: Locator;
  readonly views: Locator;
  readonly likesText: Locator;
  readonly likesButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Título
    this.title = page.locator(
      "//h1[contains(@class, 'ytd-watch-metadata')]//yt-formatted-string"
    );

    this.banner = page.locator(
      "//div[contains(@class, 'style-scope ytd-watch-metadata') and contains(@id, 'bottom-row')]"
    );

    // Views (primeiro <span> dentro de yt-formatted-string#info)
    this.views = page.locator("//yt-formatted-string[@id='info']//span[1]");

    // Curtidas: tentar pegar o span visível
    this.likesText = page.locator(
      "//button[contains(@aria-label,'like')]//span[contains(@class, 'yt-spec-button-shape-next__button-text-content')]"
    );

    // Fallback: botão inteiro (para ler aria-label se necessário)
    this.likesButton = page.locator("//button[contains(@aria-label,'like')]");
  }

  async goto(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async getVideoStats(): Promise<VideoStats> {
    await this.title.waitFor();

    const title = await this.title.innerText();

    // Clica para aparecer o valor completo de visualizações
    await this.banner.click();

    // Aguarda o elemento de visualizações ser atualizado
    await this.views.waitFor({ state: 'visible' });

    // Views completas (agora o texto deve conter o valor exato)
    const viewsText = await this.views.innerText();

    // Processa a string de visualizações para remover a vírgula
    const viewsNumericString = viewsText
      .replace(' visualizações', '')
      .replace(/\,/g, '')
      .trim();
    const views = parseInt(viewsNumericString, 10);

    // Likes com fallback
    let likes = 'N/A';
    if (await this.likesText.count()) {
      likes = await this.likesText.first().innerText();
    } else if (await this.likesButton.count()) {
      const aria = await this.likesButton.first().getAttribute('aria-label');
      if (aria) {
        // Exemplo de aria-label: "123 pessoas curtiram este vídeo"
        likes = aria.replace(/[^\d.,]/g, '').trim();
      }
    }

    return { title, views: String(views), likes };
  }
}
