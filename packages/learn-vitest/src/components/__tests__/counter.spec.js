
import Counter from '../Counter.vue'
import { mount } from '@vue/test-utils'

describe('Counter', () => {
test('emits an event when clicked', () => {
  const wrapper = mount(Counter)

  wrapper.find('button').trigger('click')
  wrapper.find('button').trigger('click')

  expect(wrapper.emitted()).toHaveProperty('increment')
})
})