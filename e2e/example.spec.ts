import { test, expect } from '@playwright/test';

// Next.jsのローカルサーバーではなく、外部のGoogleを開くテスト
// テスト関数の引数に ({ page }) と書いておくだけで、Playwright側が裏側で自動的にブラウザを起動し、クッキーやキャッシュが完全にクリアされた綺麗なタブを用意してここに引き渡してくれる仕組み
test('Playwright単体の動作確認テスト', async ({ page }) => {
  // 1. Googleのトップページに移動
  await page.goto('https://google.com');

  // 2. ページのタイトルに「Google」という文字が含まれているか検証
  await expect(page).toHaveTitle(/Google/);
});

