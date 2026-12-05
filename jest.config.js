const nextJest = require('next/jest')

// Next.js アプリのパスを指定して、Next.js の設定を読み込ませる
const createJestConfig = nextJest({
  dir: './',
})

// Jest のカスタム設定
const customJestConfig = {
  // テスト環境をブラウザ（DOM操作可能）に設定
  testEnvironment: 'jest-environment-jsdom',
  // モジュール名（エイリアス @/*）の設定がある場合
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
  // テスト前に実行するセットアップファイル（任意）
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
}

module.exports = createJestConfig(customJestConfig)
