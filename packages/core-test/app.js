import { reactive, h } from 'core'
export const App = {
    render(context) {
        return h('div', {id: 'test1'}, [
            h('h1', {}, 'Hello MiniVue'),
            h('h2', {}, '通过控制台修改nums，会触发渲染 ++obj.nums'),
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
        // 暴露给window，方便调试
        // console.log('obj', obj);
        window.obj = obj
        return obj
    }
}