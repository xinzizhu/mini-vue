import { reactive } from '../core/index.js'
import { h } from '../core/h.js'
export const App = {
    render(context) {
        return h('div', {id: 'test1'}, [
            h('h1', {}, 'Hello MiniVue'),
            h(context.tag, context.props, context.nums)
        ])
        // return             h(context.tag, context.props, context.nums)
    },

    setup() {
        const obj = reactive({
            nums: 1,
            tag:'h2',
            props: {
                a:'a',
                b:'b',
            },
        })

        window.obj = obj
        return obj
    }
}