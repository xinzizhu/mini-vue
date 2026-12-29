import type { Component, VNode, VNodeTypes } from "./types"

//模拟一个简单的实例
export interface SimpleComponentInstance {
    vnode: VNode
    type: VNodeTypes
    setupState?: Record<string, any>
    render?: () => VNode
}

export function createComponentInstance(vnode: VNode): SimpleComponentInstance {
    const component: SimpleComponentInstance = {
        vnode,
        type: vnode.type
    }
    return component
}

export function setupComponent(instance: SimpleComponentInstance) {
    // TODO
    //initProps
    //initSlots
    setupStatefulComponent(instance)
}

function setupStatefulComponent(instance: SimpleComponentInstance) {
    const component = instance.type as Component
    const { setup } = component
    if(setup){
        const setupResult = setup()
        //注入上下文
        handleSetupResult(instance, setupResult)
    }
}
function handleSetupResult(instance:SimpleComponentInstance, setupResult: any) {
    // typeof setupResult = function/object
    //TODO function

    if(typeof setupResult === 'object'){
        instance.setupState = setupResult
    }
    finishComponentSetup(instance)
}

function finishComponentSetup(instance: any) {
    const component = instance.type

    if(component.render){
        instance.render = component.render
    }
}

