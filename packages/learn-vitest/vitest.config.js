import { fileURLToPath } from 'node:url'
import { defineConfig, configDefaults } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  test: {
    exclude: [...configDefaults.exclude, 'e2e/**'],
    root: fileURLToPath(new URL('./', import.meta.url)),
    projects: [ //多projrct的时候，每个 project 会 独立创建一个 Vite server ，每个 server 都会 独立运行测试
      {
        test: {
          // 基于文件命名约定的示例
          // 非强制要求
          include: [
            'tests/unit/**/*.{test,spec}.js',
            'tests/**/*.unit.{test,spec}.js',
          ],
          name: 'unit',
          environment: 'jsdom',
          globals: true,
        },
      },

      {
        test: {
          // 基于文件命名约定的示例
          // 非强制要求
          include: [
            'tests/browser/**/*.{test,spec}.js',
            'tests/**/*.browser.{test,spec}.js',
          ],
          name: 'browser',
          globals: true,
          browser: {
            enabled: true,
            provider: playwright(),
            instances: [
              { browser: 'chromium' },
            ],
          },
        },
      },

      {
        plugins: [vue()],
        test: {
          //兜底测试
          // 基于文件命名约定的示例
          // 非强制要求
          include: [
            'src/components/__test__/*.{test,spec}.js',
            'src/components/**/*.{test,spec}.js',
          ],
          name: 'components',
          environment: 'jsdom',
          globals: true,
        },
      },

      {
        test: {
          //兜底测试
          // 基于文件命名约定的示例
          // 非强制要求
          include: [
            'src/utils/__test__/*.{test,spec}.js',
            'src/utils/**/*.{test,spec}.js',
          ],
          name: 'utils',
          environment: 'jsdom',
          globals: true,
        },
      },
    ],
  },
})