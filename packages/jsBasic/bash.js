import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const { argv } = process

const [, , fileName] = argv

if (!fileName) {
  console.error('用法：pnpm run dev xxx  等价运行 src/xxx.js')
  process.exit(1)
}

const targetPath = path.resolve(__dirname, 'src', `${fileName}.js`)

await import(pathToFileURL(targetPath).href)