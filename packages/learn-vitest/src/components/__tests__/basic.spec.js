import { mount } from '@vue/test-utils'
import RanderMessage from '../../components/RanderMessage.vue'  


describe('RanderMessage', () => {
  it('renders the message', () => {
    const wrapper = mount(RanderMessage, {
      props: {
        message: 'Hello, Vue!',
      },
    })
    expect(wrapper.text()).toContain('Hello, Vue!')
  })
})
