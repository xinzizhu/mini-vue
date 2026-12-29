import { Component } from "./component"

export type VNodeTypes =
  | string                // 普通元素 'div'
  | Component

// todo: 等实现渲染器宿主节点字段后再加回 HostNode / HostElement
export interface VNode {
  __v_isVNode: true

  type: VNodeTypes
  props: Record<string, any> | null
  key: string | number | symbol | null
  ref: any
  children: VNode[] | string | null
  // shapeFlag: number    // 位标记：元素 / 有状态组件 / 函数组件 / 文本等
  // patchFlag: number    // 优化标记，diff 时跳过不变属性
  // 还有 dynamicProps、el、scopeId、source 等内部字段

  // todo: 后续开发补回来
  // el: HostNode | null
  // component: ComponentInternalInstance | null
}
