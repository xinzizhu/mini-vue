import { ReactiveFlags } from "./constant"
import { track, trigger } from "./effect"
import { reactive, readonly } from "./reactive"
import { ProxyObject, TargetKey } from "./type"
import { extend, isObject } from '@guide-mini-vue/shared'

function createGetter(isReadonly: boolean = false, isShallow:boolean= false) {
    return function get(target:ProxyObject, key:TargetKey) {
        if(key === ReactiveFlags.IS_REACTIVE ){
            return !isReadonly
        }
        if(key === ReactiveFlags.IS_READONLY ){
            return isReadonly
        }
        const res = Reflect.get(target, key)
        if(isShallow){
            return res
        }
        if(isObject(res)){
            return isReadonly? readonly(res): reactive(res)
        }
        if (!isReadonly) {
            // 触发依赖收集
            track(target, key)
        }
        return res
    }
}

function createSetter() {
    return function set(target:ProxyObject, key:TargetKey, val:any) {
        const res = Reflect.set(target, key, val)
        // 触发依赖触发
        trigger(target, key)
        return res
    }
}

const reactiveGet = createGetter();
const reactiveSet = createSetter();
const readonlyGet = createGetter(true);
const shallowReadonlyGet = createGetter(true, true)

export interface ProxyHandlers{
    get: (target:ProxyObject, key: TargetKey)=> any,
    set: (target:ProxyObject, key: TargetKey, val:any)=> any,
}

export const mutableHandlers:ProxyHandlers = {
    get: reactiveGet,
    set: reactiveSet,
}

export const readonlyHandlers:ProxyHandlers = {
    get: readonlyGet,
    set(target:ProxyObject, key:TargetKey, val:any){
        console.warn(`set ${String(key)} error, target is readonly can not set value`)
        return true
    }
}

export const shallowReadonlyHandlers:ProxyHandlers = extend({}, readonlyHandlers, {get:shallowReadonlyGet})