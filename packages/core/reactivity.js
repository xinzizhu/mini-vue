export class Dep {
    constructor(val){
        this._val = val
        this._depends = new Set()
    }

    get value(){
        this.collectDepend()
        return this._val
    }

    set value(newVal){
        this._val = newVal
        this.triggerDepend()
    }

    collectDepend(){
        if(activeEffect){
            this._depends.add(activeEffect)
        }
    }

    triggerDepend(){
        this._depends.forEach(effect => effect())
    }
}

let activeEffect = null;

export function effectWatch(fn){
    activeEffect = fn;
    fn();
    activeEffect = null;
}

export function ref(val){
    return new Dep(val);
}

let targetMap = new Map();
export function reactive(raw){
    return new Proxy(raw,{
        get(target, key){
            let dep = getDep(target, key)
            dep.collectDepend()
            return Reflect.get(target,key);
        },

        set(target, key, newVal){
            let dep = getDep(target, key)
            let result = Reflect.set(target, key, newVal);
            dep.triggerDepend()
            return result;
        }
    })
}

function getDep(target, key) {
    let depMap = targetMap.get(target)
    if (!depMap) {
        depMap = new Map()
        targetMap.set(target, depMap)
    }
    let dep = depMap.get(key)
    if (!dep) {
        dep = new Dep()
        depMap.set(key, dep)
    }
    return dep
}
