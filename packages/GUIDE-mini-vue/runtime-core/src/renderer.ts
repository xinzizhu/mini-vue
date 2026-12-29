import { createComponentInstance, setupComponent, SimpleComponentInstance } from "./component"
import { VNode, Container } from "./types"

export function render(vnode: VNode, container: Container) {
    patch(vnode, container)
}

function patch(vnode: VNode, container: Container) {
    //处理组件
    processComponent(vnode, container)
    // processElement()
}

function processComponent(vnode: VNode, container: Container) {
    mountComponent(vnode, container)
}

function mountComponent(vnode: VNode, container: Container) {
    const instance = createComponentInstance(vnode)

    setupComponent(instance);
    setupRenderEffect(instance, container)
}

function setupRenderEffect(instance: SimpleComponentInstance, container: Container) {
    if (instance.render) {
        const subTree = instance.render();
        patch(subTree, container)
    }
}
