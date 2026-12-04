import { describe, expect, it } from 'vitest'
import { mountComponent } from '@/test/harness'
import LwCollapsible from '@/component/ui/lw-collapsible.vue'

const mountSection = (props: Record<string, unknown> = {}) => mountComponent(LwCollapsible, {
	props: { title: 'Used to craft', ...props },
	slots: { default: '<a href="/x" class="content">Content</a>' },
})

describe('lw-collapsible.vue', () => {
	it('is closed by default, its body out of reach', () => {
		const wrapper = mountSection()
		expect(wrapper.classes()).not.toContain('open')
		expect(wrapper.find('.header').attributes('aria-expanded')).toBe('false')
		expect(wrapper.find('.body').attributes()).toHaveProperty('inert')
		// The content stays in the page, folded: the tooltip keeps its text.
		expect(wrapper.find('.content').exists()).toBe(true)
	})

	it('opens and closes on a click on its header', async () => {
		const wrapper = mountSection()
		await wrapper.find('.header').trigger('click')
		expect(wrapper.classes()).toContain('open')
		expect(wrapper.find('.header').attributes('aria-expanded')).toBe('true')
		expect(wrapper.find('.body').attributes()).not.toHaveProperty('inert')
		await wrapper.find('.header').trigger('click')
		expect(wrapper.classes()).not.toContain('open')
	})

	it('shows its title', () => {
		expect(mountSection().find('.header').text()).toContain('Used to craft')
	})
})
