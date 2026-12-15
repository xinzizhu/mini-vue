### effect 函数

`effect` 是 **Vue3 响应式系统底层核心函数**：接收一个副作用函数，**自动追踪函数内部用到的响应式数据（依赖收集 track）；当响应式数据修改时，自动重新执行这个函数（触发 trigger）**。
默认`lazy:false`是会先执行一次副作用函数。

### ref 和 reactive 的区别

`reactive` 使用 ES Proxy 代理整个对象；`ref` 是一个 RefImpl 包装对象，靠 `.value` 的 getter/setter 劫持读写。
[深入响应式](https://cn.vuejs.org/guide/extras/reactivity-in-depth)

``` js
//伪代码
function reactive(obj) {
  return new Proxy(obj, {
    get(target, key) {
      track(target, key)
      return target[key]
    },
    set(target, key, value) {
      target[key] = value
      trigger(target, key)
    }
  })
}

function ref(value) {
  const refObject = {
    get value() {
      track(refObject, 'value')
      return value
    },
    set value(newValue) {
      value = newValue
      trigger(refObject, 'value')
    }
  }
  return refObject
}
```

