import { effectWatch } from './reactivity.js'
import { mountElement, diff } from './renderer.js'
export function createApp(AppComponent){
    return {
        mount(selector){
            const app = document.querySelector(selector)
            const context = AppComponent.setup()
            let isMounted = false
            let prevSubTree = null
            effectWatch(()=>{
                if(!isMounted){
                    isMounted = true
                    const subTree = AppComponent.render(context)
                    mountElement(subTree, app)
                    prevSubTree = subTree
                }else{
                    const subTree = AppComponent.render(context)
                    diff(prevSubTree, subTree)
                    prevSubTree = subTree
                }
            })
        }
    };
}