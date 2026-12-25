import { extend } from '@guide-mini-vue/shared'

let activeEffect: ReactiveEffect
let shouldTrick: boolean = false
const targetMap = new Map()

interface Runner {
    (): any,
    effect?: any
}
interface EffectOption extends Object {
    scheduler?: () => any
    onStop?: () => any
}

export class ReactiveEffect {
    private _fn: () => any
    private _active: boolean = true
    scheduler: (() => any) | undefined
    deps: Set<ReactiveEffect>[] = []
    onStop?: () => any

    constructor(fn: () => any, scheduler?: () => void) {
        this._fn = fn
        this.scheduler = scheduler
    }
    run() {
        if (!this._active) return this._fn()
            ;; activeEffect = this
        shouldTrick = true
        const result = this._fn()
        shouldTrick = false
        return result
    }
    stop() {
        if (this._active) {
            this._active = false
            this.onStop?.()
            clearEffectDeps(this)
        }
    }
}

function clearEffectDeps(effect: ReactiveEffect) {
    effect.deps.forEach((dep) => {
        dep.delete(effect)
    })
    effect.deps.length = 0
}

export function isTracking() {
    return shouldTrick && activeEffect !== undefined
}

export function track<T extends object>(target: T, key: keyof T) {
    if (!isTracking()) return
    let depsMap = targetMap.get(target)
    if (!depsMap) {
        depsMap = new Map()
        targetMap.set(target, depsMap)
    }
    let dep = depsMap.get(key)
    if (!dep) {
        dep = new Set<ReactiveEffect>()
        depsMap.set(key, dep)
    }
    trackEffect(dep)
}

export function trackEffect(dep: Set<ReactiveEffect>) {
    if (dep.has(activeEffect)) return
    dep.add(activeEffect)
    activeEffect.deps.push(dep)
}

export function trigger<T extends object>(target: T, key: keyof T) {
    const depsMap = targetMap.get(target)
    const deps = depsMap.get(key)
    if (deps) {
        triggerEffect(deps)
    }
}

export function triggerEffect(deps: Set<ReactiveEffect>) {
    for (const effect of deps) {
        if (effect.scheduler) {
            effect.scheduler()
        }
        else {
            effect.run()
        }
    }
}

export function effect(fn: () => any, options: EffectOption = {}): Runner {
    const scheduler = options.scheduler
    const effect = new ReactiveEffect(fn, scheduler)
    extend(effect, options)
    effect.run()
    const runner: Runner = effect.run.bind(effect)
    runner.effect = effect
    return runner
}

export function stop(runner: Runner) {
    runner.effect.stop()
}