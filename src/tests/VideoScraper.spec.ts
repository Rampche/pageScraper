import { test } from 'playwright/test';
import { YouTubeVideoPage } from '../pages/YoutubePage';

test('Scraping de estatísticas de vídeo do YouTube', async ({ page }) => {
  const videoPage = new YouTubeVideoPage(page);

  const url = 'https://www.youtube.com/watch?v=Yhv19le0sBw'; // exemplo
  await videoPage.goto(url);

  const stats = await videoPage.getVideoStats();

  console.log('📊 Estatísticas do Vídeo:');
  console.log(`Título: ${stats.title}`);
  console.log(`Visualizações: ${stats.views}`);
  console.log(`Curtidas: ${stats.likes}`);
});
