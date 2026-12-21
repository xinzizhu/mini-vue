import { track, trigger } from './effect'
export function reactive<T extends object>(row: T): T {
    return new Proxy(row, {
        get(target, key){
            const res = Reflect.get(target, key)
            // 触发依赖收集
            track(target, key as keyof T)
            return res
        },
        set(target, key, val){
            const res = Reflect.set(target, key, val)
            // 触发依赖触发
            trigger(target, key as keyof T)
            return res
        }
    })
}