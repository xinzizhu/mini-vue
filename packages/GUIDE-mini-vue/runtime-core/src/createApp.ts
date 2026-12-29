import { render } from "./renderer"
import { createVNode } from "./vnode"
import type { Component } from "./types"

export function createApp(rootComponent: Component){
    return {
        mount(rootContainer: string){
            const vnode = createVNode(rootComponent)
            render(vnode, rootContainer)
        }
    }
}
