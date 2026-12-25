export interface ProxyObject{
    [key:string | symbol ]: any
}
export type TargetKey = keyof ProxyObject

interface SurpassObject{
    [key:string | symbol ]: any
}

type EmptyParamsReturnAny = ()=> any