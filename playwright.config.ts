import { defineConfig, devices } from '@playwright/test';

// ローカル開発時は localhost:3000、Amplify（CI）上でも 3000 ポートを対象にする
const PORT = process.env.PORT || 3000;
const BASE_URL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: './e2e', // E2Eテストコードを配置するディレクトリ
  fullyParallel: true, // テストを並列で高速実行
  forbidOnly: !!process.env.CI, // CI環境（Amplify）では .only の消し忘れをエラーにする
  retries: process.env.CI ? 2 : 0, // CI環境では失敗時に2回まで自動再試行
  workers: process.env.CI ? 1 : undefined, // CI環境のメモリ制限を考慮してワーカー数を制限
  reporter: 'html', // テスト結果をHTMLレポートで出力（Amplifyのartifactsに保存される）

  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry', // 失敗した時だけ画面遷移のトレース（証跡）を残す
    screenshot: 'only-on-failure', // 失敗時のみスクリーンショットを撮影
  },

   // テストを行うブラウザの指定（一般的な3種）
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  /*
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  */
    ],
  });
