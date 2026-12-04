<template lang="html">
	<div class="lw-collapsible" :class="{ open }">
		<!-- A section of a tooltip that opens on click: a header with a chevron that turns,
		     and a body that unfolds in height. Closed by default. -->
		<button type="button" class="header" :aria-expanded="open" @click.stop="open = !open">
			<span class="title"><slot name="title">{{ title }}</slot></span>
			<v-icon class="chevron">mdi-chevron-down</v-icon>
		</button>
		<!-- Grid rows from 0fr to 1fr: the only way to animate up to the content's own
		     height without measuring it. `inert` keeps a closed body out of the tab order. -->
		<div class="body" :inert="!open">
			<div class="inner">
				<slot />
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineOptions({ name: 'LWCollapsible' })

defineProps<{
	title?: string
}>()

// Local state: closed each time the section is shown (a tooltip is rebuilt per item).
const open = ref(false)
</script>

<style lang="scss" scoped>
	// Same block and header as the "Used to craft" section of the item tooltip.
	.lw-collapsible {
		text-align: left;
		border-top: 1px solid var(--border);
		background: var(--pure-white);
	}
	.header {
		display: flex;
		align-items: center;
		gap: 6px;
		width: 100%;
		padding: 6px 8px;
		border: none;
		background: none;
		font: inherit;
		font-size: 13px;
		color: var(--text-color-secondary);
		text-align: left;
		cursor: pointer;
		&:hover {
			background: var(--background-secondary);
			color: var(--text-color);
		}
		&:focus-visible {
			outline: 2px solid var(--primary);
			outline-offset: -2px;
		}
	}
	.title {
		flex: 1;
		min-width: 0;
	}
	.chevron {
		font-size: 18px;
		color: inherit;
		transition: transform 0.2s ease;
	}
	.open .chevron {
		transform: rotate(180deg);
	}
	.body {
		display: grid;
		grid-template-rows: 0fr;
		transition: grid-template-rows 0.2s ease;
	}
	.open .body {
		grid-template-rows: 1fr;
	}
	.inner {
		min-height: 0;
		overflow: hidden;
	}
	@media (prefers-reduced-motion: reduce) {
		.chevron, .body { transition: none; }
	}
</style>
