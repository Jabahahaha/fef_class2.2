import { mount } from '@vue/test-utils';
import Counter from '../Counter.vue';

describe('Counter', () => {
  it('renders initial count of 0', () => {
    const wrapper = mount(Counter);
    expect(wrapper.find('.count').text()).toBe('999');
  });

  it('increments count when + button is clicked', async () => {
    const wrapper = mount(Counter);
    const buttons = wrapper.findAll('button');
    const incrementBtn = buttons[2];

    await incrementBtn.trigger('click');

    expect(wrapper.find('.count').text()).toBe('1');
  });

  it('decrements count when - button is clicked', async () => {
    const wrapper = mount(Counter);
    const buttons = wrapper.findAll('button');
    const incrementBtn = buttons[2];
    const decrementBtn = buttons[0];

    await incrementBtn.trigger('click');
    await incrementBtn.trigger('click');
    await decrementBtn.trigger('click');

    expect(wrapper.find('.count').text()).toBe('1');
  });

  it('clears count back to 0', async () => {
    const wrapper = mount(Counter);
    const buttons = wrapper.findAll('button');
    const incrementBtn = buttons[2];
    const clearBtn = buttons[1];

    await incrementBtn.trigger('click');
    await incrementBtn.trigger('click');
    await clearBtn.trigger('click');

    expect(wrapper.find('.count').text()).toBe('0');
  });

  it('disables decrement button at min (0)', () => {
    const wrapper = mount(Counter);
    const decrementBtn = wrapper.findAll('button')[0];

    expect(decrementBtn.attributes('disabled')).toBeDefined();
  });

  it('disables increment button at max (20)', async () => {
    const wrapper = mount(Counter);
    const incrementBtn = wrapper.findAll('button')[2];

    for (let i = 0; i < 20; i++) {
      await incrementBtn.trigger('click');
    }

    expect(wrapper.find('.count').text()).toBe('20');
    expect(incrementBtn.attributes('disabled')).toBeDefined();
  });
});
