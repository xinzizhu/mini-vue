import Todo from '../Todo.vue'
import { mount } from '@vue/test-utils'

describe('Todo', () => {
  it('test add todo item', async () => {
    const wrapper = mount(Todo)
    expect(wrapper.findAll('[data-test="todo-item"]').length).toBe(2)
    await wrapper.get('[data-test="todo-input"]').setValue('学习vue4')
    await wrapper.get('[data-test="todo-add"]').trigger('click')
    expect(wrapper.findAll('[data-test="todo-item"]').length).toBe(3)
    await wrapper.get('[data-test="todo-add"]').trigger('click')
    expect(wrapper.findAll('[data-test="todo-item"]').length).toBe(3)
  })

  it('test class', async () => {
    const wrapper = mount(Todo)
    const wrapperCheckboxs = wrapper.findAll('[data-test="todo-checkbox"]')
    await wrapperCheckboxs[0].setChecked(true)
    await wrapperCheckboxs[1].setChecked(true)
    expect(wrapper.findAll('[data-test="todo-item"]').map(item => item.classes('completed'))).toEqual([true, true])
  })
})