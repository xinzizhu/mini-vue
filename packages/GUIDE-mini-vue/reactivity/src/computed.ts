import { ReactiveEffect } from "./effect"
import { EmptyParamsReturnAny } from "./type"

export class ComputedRefImpl{
    private _getter: EmptyParamsReturnAny
    private _effect: ReactiveEffect
    private _assigned: any
    private _result: any
    constructor(getter:EmptyParamsReturnAny){
        this._getter = getter
        this._effect = new ReactiveEffect(getter,()=>{
            if(this._assigned){
                this._assigned = false
            }
        })
    }
    get value(){
        if(!this._assigned){
            this._assigned = true
            this._result = this._effect.run()//再去执行getter
        }
        return this._result
    }
}
export function computed(getter:EmptyParamsReturnAny){
    return new ComputedRefImpl(getter)
}