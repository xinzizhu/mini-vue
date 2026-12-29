import type { VNode, VNodeTypes } from "./types"

export function createVNode(type: VNodeTypes, props?: Record<string, any> | null, children?: VNode[] | string | null): VNode {
    return {
        __v_isVNode: true,
        type,
        props: props ?? null,
        key: null,
        ref: null,
        children: children ?? null,
    }
}
