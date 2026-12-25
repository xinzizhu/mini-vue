import { hasChanged, isObject } from "@guide-mini-vue/shared"
import { trackEffect, ReactiveEffect, triggerEffect, isTracking } from "./effect"
import { reactive } from "./reactive"
import { SurpassObject } from "./type"

class RefImpl {
    private _value
    private _rawValue
    dep = new Set<ReactiveEffect>
    __v_isRef:boolean = true

    constructor(value: any) {
        this._rawValue = value
        this._value = convert(value)
    }
    get value() {
        trackRefEffect(this)
        return this._value
    }
    set value(newValue) {
        if (hasChanged(this._rawValue, newValue)) {
            this._rawValue = newValue
            this._value = convert(newValue)
            triggerEffect(this.dep)
        }
    }
}

function trackRefEffect(ref: RefImpl) {
    if (isTracking()) {
        trackEffect(ref.dep)
    }
}

function convert(val:any){
    return isObject(val)? reactive(val) : val
}

export function ref(val: any) {
    return new RefImpl(val)
}

export function isRef(ref:any){
    return !!ref.__v_isRef
}

export function unRef(ref:any){
    return isRef(ref)? ref.value : ref
}

export function proxyRefs(objectWithRef:SurpassObject){
    return new Proxy(objectWithRef,{
        get(target,key){
            return unRef(Reflect.get(target,key))
        }
    })
}