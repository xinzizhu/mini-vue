import { effectWatch, reactive } from '../core/index.js'
const App = {
    render(context){
        effectWatch(()=>{
            let app = document.querySelector('#app')
            let element = document.createElement('div')
            element.innerHTML = 'Hello MiniVue'
            let response = document.createTextNode(context.nums)
            element.appendChild(response)
            app.appendChild(element)
        })
    },

    setup(){
        const obj = reactive({nums:1})
        return obj
    }
}

window.obj = App.setup()
App.render(window.obj)