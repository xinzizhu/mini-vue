import { VNode, VNodeTypes } from "./types";
import { createVNode } from "./vnode";

export function h(type: VNodeTypes, props?: Record<string, any> | null, children?: VNode[] | string | null): VNode {
    return createVNode(type, props, children)
}