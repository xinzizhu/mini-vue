import resolve from '@rollup/plugin-node-resolve'
import typescript from '@rollup/plugin-typescript'
import esbuild from "rollup-plugin-esbuild"

export default {
    // 单文件打包入口
  input: "index.ts",
  output: {
    // 打包出口
    file: "dist/bundle.js",
    // 打包类型
    format: "cjs",
  },
  plugins:[
    resolve(),//解决外部依赖打包问题
    esbuild(),
    typescript()
  ]
};
