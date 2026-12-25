import { mutableHandlers, readonlyHandlers, ProxyHandlers, shallowReadonlyHandlers } from './baseHandlers'
import { ReactiveFlags } from './constant'
import { ProxyObject } from './type'
function createProxy(row:ProxyObject, handlers:ProxyHandlers){
    return new Proxy(row, handlers)
}

export function reactive(row:ProxyObject){
    return createProxy(row, mutableHandlers)
}

export function readonly(row:ProxyObject){
    return createProxy(row, readonlyHandlers)
}

export function shallowReadonly(row:ProxyObject){
    return createProxy(row, shallowReadonlyHandlers)
}

export function isReactive(val:any){
    if(typeof val !== 'object') return false
    return !!val[ReactiveFlags.IS_REACTIVE]
}

export function isReadonly(val:any){
    if(typeof val !== 'object') return false
    return !!val[ReactiveFlags.IS_READONLY]
}

export function isProxy(val:any){
    return isReactive(val) || isReadonly(val)
}