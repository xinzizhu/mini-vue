import { extend } from '@guide-mini-vue/shared'

class ReactiveEffect{
    private _fn:() => any
    private _active:boolean = true
    scheduler: (()=>any) | undefined
    deps: Set<ReactiveEffect>[] = []
    onStop?: ()=> any

    constructor(fn: () => any, scheduler?:()=> void){
        this._fn = fn
        this.scheduler = scheduler
    }
    run(){
        activeEffect = this
        return this._fn()
    }
    stop(){
        if(this._active){
            this._active = false
            this.onStop?.()
            clearEffectDeps(this)
        }
    }
}

function clearEffectDeps(effect:ReactiveEffect){
    effect.deps.forEach((dep)=>{
        dep.delete(effect)
    })
}

interface Runner{
    (): any,
    effect?: any
}

const targetMap = new Map()
export function track<T extends object>(target: T, key: keyof T){
    let depsMap = targetMap.get(target)
    if(!depsMap){
        depsMap = new Map()
        targetMap.set(target, depsMap)
    }
    let dep = depsMap.get(key)
    if(!dep){
        dep = new Set<ReactiveEffect>()
        depsMap.set(key, dep)
    }
    if(activeEffect){
        dep.add(activeEffect)
        activeEffect.deps.push(dep)
    }
}

let activeEffect:ReactiveEffect

export function trigger<T extends object>(target: T, key: keyof T){
    const depsMap = targetMap.get(target)
    const deps = depsMap.get(key)
    if(deps){
        for(const effect of deps){
            if(effect.scheduler){
                effect.scheduler()
            }
            else{
                effect.run()
            }
        }
    }
}

interface EffectOption extends Object{
    scheduler?:()=> any
    onStop?:()=> any
}

export function effect(fn: ()=> any, options:EffectOption = {}):Runner{
    const scheduler = options.scheduler
    const _effect = new ReactiveEffect(fn, scheduler)
    extend(_effect,options)
    _effect.run()
    const runner:Runner =  _effect.run.bind(_effect)
    runner.effect = _effect
    return runner
}

export function stop(runner:Runner){
    runner.effect.stop()
}