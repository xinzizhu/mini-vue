import { Data } from "./basic"
import { Component, ComponentPublicInstance } from "./component"

// createApp 签名
export type CreateAppFunction<HostElement> = (
  rootComponent: Component,
  rootProps?: Data | null
) => App<HostElement>

export interface App<HostElement = any> {
  // version: string
  // config: AppConfig

  // 插件
  //   use: <Options extends unknown[]>(
  //     plugin: Plugin<Options>,
  //     ...options: NoInfer<Options>
  //   ) => this

  // 全局混入（不推荐大量使用）
  //   mixin(mixin: ComponentOptions): this

  // 全局组件：不传第二个参数是读，传了是注册
  //   component(name: string): Component | undefined
  //   component<T extends Component>(name: string, component: T): this

  // 全局指令
  //   directive(name: string): Directive | undefined
  //   directive(name: string, directive: Directive): this

  // 挂载
  mount(
    rootContainer: HostElement | string,
    // isHydrate?: boolean,
    // isSVG?: boolean
  ): ComponentPublicInstance

  // 卸载整个应用
  //   unmount(): void

  // 全局 provide
  //   provide<T>(key: InjectionKey<T> | string | symbol, value: T): this

  // 内部字段（源码里存在，业务尽量不要直接访问）
  //   _uid: number
  //   _component: ConcreteComponent
  //   _props: Data | null
  //   _container: HostElement | null
  //   _context: AppContext
  //   _instance: ComponentInternalInstance | null
}
