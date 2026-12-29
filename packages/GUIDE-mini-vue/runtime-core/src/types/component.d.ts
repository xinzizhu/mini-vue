import { Data } from "./basic"
import { VNode } from "./vnode"

type Slots = Record<string, (...args: any[]) => VNode[] | undefined>
type EmitsOptions = Record<string, any>
type EmitFn<E> = (event: keyof E, ...args: any[]) => void

interface SetupContext<E extends EmitsOptions = {}> {
    readonly attrs: Data
    readonly slots: Slots
    readonly emit: EmitFn<E>
    readonly expose: (exposed?: Record<string, any>) => void
    // ssrRender 是 SSR 附加字段，客户端一般不用
}

// 函数式组件
type FunctionalComponent<P = {}, E extends EmitsOptions = {}> = (
    props: P,
    ctx: SetupContext<E>
) => VNode | null

// 组件选项对象（选项式）
// todo: 后续开发补回 props / emits / data / setup 等完整签名与泛型参数
// todo: 恢复完整泛型 ComponentOptions<P, B, D, C, M, Mixin, Extends, E>
interface ComponentOptions {
    // props?: P
    // emits?: E
    // data?: () => D
    setup?: (props?: Data, ctx?: any) => Data
    render?: () => VNode
}

// DefineComponent 是 defineComponent 返回的类型，是一个复杂泛型
// 对外表现：同时包含组件选项 + TS 推导出来的 props/emits/实例类型
// todo: 等完整泛型实现后再补回 PropsOrPropOptions / RawBindings 等参数
type DefineComponent = ComponentOptions & {
    // 内部标记，让 TS 识别这是 defineComponent 产物
    __isScriptSetup?: boolean
}

// ConcreteComponent：可以直接传给 createVNode 的合法组件
type ConcreteComponent =
    | ComponentOptions
    // | FunctionalComponent
    | DefineComponent

// 对外导出的 Component 别名
export type Component = ConcreteComponent

export interface ComponentPublicInstance {
    // 内置属性
    // $: ComponentInternalInstance
    // $el: any
    // $data: Record<string, any>
    // $props: Record<string, any>
    // $attrs: Record<string, any>
    // $slots: Slots
    // $refs: Record<string, any>
    // $parent: ComponentPublicInstance | null
    // $root: ComponentPublicInstance | null

    // 内置方法
    // $emit: (...args: any[]) => void
    //   $nextTick: typeof nextTick
    //   $watch: typeof watch

    // 类型工具：用于扩展、推断用户 expose 出去的属性
    [key: string]: any
}

// todo: 组件内部实例类型，等实现到组件更新阶段再补全
// interface ComponentInternalInstance {
//     // 基础标识
//     uid: number
//     type: Component // 组件定义（ConcreteComponent）
//     parent: ComponentInternalInstance | null
//     root: ComponentInternalInstance
//
//     // VNode 相关
//     vnode: VNode
//     next: VNode | null // 新 vnode，patch 用
//     subTree: VNode // 本次渲染产出的 vnode 树
//
//     // 状态
//     props: Data
//     propsOptions: any
//     attrs: Data
//     slots: Slots
//     emits: EmitsOptions
//     exposed: Record<string, any> | null
//
//     // 响应式 & effect 核心（和你之前问的 effect、依赖收集强相关）
//     setupState: Data // setup 返回的绑定变量
//     setupContext: SetupContext | null
//     //renderEffect: ReactiveEffect | null // 渲染 effect
//     update: () => void // 触发更新的包装函数
//     isMounted: boolean
//     isUnmounted: boolean
//
//     // 代理：proxy 就是对外的 this（ComponentPublicInstance）
//     proxy: ComponentPublicInstance | null
//     // 原始对象，避开 proxy
//     raw: ComponentPublicInstance | null
//
//     // 生命周期标记
//     bc: any // beforeCreate
//     c: any  // created
//     bm: any // beforeMount
//     m: any  // mounted
//     bu: any // beforeUpdate
//     u: any  // updated
//     bum: any // beforeUnmount
//     um: any // unmounted
//
//     // 内部工具
//     provides: Data
//     ctx: Data // 组件上下文对象（选项式 this 底层容器）
//     render: any
// }
