### rollup 执行流程

读取入口文件
-> 解析模块依赖
-> 通过插件转换源码
-> 判断并移除未使用代码（tree shaking）
-> 生成 bundle
-> 输出文件

-- 解析是把代码解析成抽象语法树AST。编译是把一种代码编译成另一种代码。

### 解决外部依赖库问题

有 2 种方法引入外部资源：

添加插件 @rollup/plugin-node-resolve 将我们编写的源码与依赖的第三方库进行合并；
配置 external 属性，告诉 rollup.js 哪些是外部的类库。

### 常用到的plugin

1. `rollup-plugin-node-externals`
   解决每一个外部依赖都要手动去添加的问题

```js
import externals from "rollup-plugin-node-externals";

export default [
  {
    plugins: [
      externals({
        devDeps: false, // devDependencies 类型的依赖就不用加到 externals 了。
      }),
    ],
  },
];
```

2. `@rollup/plugin-commonjs`
   rollup.js 编译源码中的模块引用默认只支持 ES6+的模块方式 import/export。然而大量的 npm 模块是基于 CommonJS 模块方式，这就导致了大量 npm 模块不能直接编译使用。
   需要添加 @rollup/plugin-commonjs 插件来支持基于 CommonJS 模块方式 npm 包。

```js
import commonjs from "@rollup/plugin-commonjs";

export default {
  plugins: [commonjs()],
};
```

3. `esbuild`
介绍

```js
import esbuild from "rollup-plugin-esbuild"

export default {
  plugins: [esbuild()],
};
```

### 处理css资源

#### 解决打包引入问题

`rollup-plugin-postcss` 在打包的时候能够处理样式文件的引入问题。 默认集成了对 scss、less、stylus 的支持。

```js
import postcss from "rollup-plugin-postcss";

export default {
  plugins: [postcss()],
};
```

#### 解决样式资源在不同浏览器版本的兼容问题

`autoprefixer`

在package.json中配置要支持的浏览器版本

```json
  "browserslist": [
    "defaults",
    "not ie < 8",
    "last 2 versions",
    "> 1%",
    "iOS 7",
    "last 3 iOS versions"
  ]
```

在plugin中启用这个插件

```js
import autoprefixer from "autoprefixer";
import postcss from "rollup-plugin-postcss";
plugins: [
    postcss({
        plugins: [autoprefixer()],
    }),
],
```

#### css压缩

`cssnano` 也是放到postcss插件的配置项里
```js
import cssnano from "cssnano";
import postcss from "rollup-plugin-postcss";
plugins: [
    postcss({
        plugins: [cssnano()],
    }),
],
```

#### 抽离css为单独文件

```js
export default [
  {
    plugins: [
      postcss({
        plugins: [autoprefixer(), cssnano()],
        extract: "css/index.css",
      }),
    ],
  },
];
```

---

### 处理TypeScript资源

#### 解析ts
`@rollup/plugin-typescript` 

```js
import typescript from "@rollup/plugin-typescript";
export default [
  {
    plugins: [typescript()];
  }
];
```

#### 导出类型声明文件
```js
import typescript from "@rollup/plugin-typescript";
export default [
  {
    plugins: [
        typescript({
            outDir: "dist",
            declaration: true,
            declarationDir: "dist",
        })
    ];
  }
];
```

### 解决注释和log代码
`@rollup/plugin-strip` 用于从代码中删除 debugger 语句和函数。包括 assert.equal、console.log 等等。
```js
import strip from "@rollup/plugin-strip";
export default [
  {
    plugins: [
        strip()
    ];
  }
];
```

### 打包出来的文件结构配置

```js
output: {
    dir: path.dirname('dist/bundle.js'),
    format: 'es',
    exports: 'named', // 指定导出模式（自动、默认、命名、无）
    preserveModules: true, // 保留模块结构
    preserveModulesRoot: 'src', // 将保留的模块放在根级别的此路径下
  },
```