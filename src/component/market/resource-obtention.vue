<template lang="html">
	<lw-collapsible v-if="obtention" class="obtention" :title="$t('main.obtention')">
		<!-- Where the resource drops, as the encyclopedia documents it. Rows set to "all"
		     (context, map) are left out: only the fights are always said. Folded by default:
		     the tooltip stays short, the player opens what they came for. -->
		<div class="rows">
			<div>{{ $t('main.obtention_fights') }} : <b>{{ fights }}</b></div>
			<div v-if="contexts">{{ $t('main.obtention_context') }} : <b>{{ contexts }}</b></div>
			<div v-if="maps">{{ $t('main.obtention_maps') }} : <b>{{ maps }}</b></div>
			<div v-if="season">{{ $t('main.obtention_season') }} : <b>{{ season }}</b></div>
		</div>
	</lw-collapsible>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import LwCollapsible from '@/component/ui/lw-collapsible.vue'
import { itemImageName, type ItemTemplate } from '@/model/item'
import { RESOURCE_OBTENTION, type ObtentionContext, type ObtentionFight } from '@/model/resource-obtention'

defineOptions({ name: 'ResourceObtention' })

const { t } = useI18n()

const props = defineProps<{
	resource?: ItemTemplate
}>()

const FIGHT_LABELS: { [fight in ObtentionFight]: string } = {
	solo: 'main.fight_solo',
	farmer: 'main.farmer',
	team: 'main.team',
	battle_royale: 'main.battle_royale',
	boss: 'main.obtention_boss',
	arena: 'main.arena',
}

const CONTEXT_LABELS: { [context in ObtentionContext]: string } = {
	garden: 'main.garden',
	tournament: 'main.tournament',
}

const obtention = computed(() => props.resource?.name ? RESOURCE_OBTENTION[itemImageName(props.resource)] ?? null : null)

const fights = computed(() => {
	const o = obtention.value
	if (!o) return ''
	const fights = o.fights === 'all' ? t('main.obtention_all')
		: o.fights === 'all_but_boss' ? t('main.obtention_all_but_boss')
		: o.fights.map(f => t(FIGHT_LABELS[f])).join(', ')
	return o.perKill ? fights + ', ' + t('main.obtention_per_kill') : fights
})

const contexts = computed(() => {
	const o = obtention.value
	if (!o || o.contexts === 'all') return ''
	return o.contexts.map(c => t(CONTEXT_LABELS[c])).join(', ')
})

const maps = computed(() => {
	const o = obtention.value
	if (!o || o.maps === 'all') return ''
	return o.maps.map(m => t('main.map_' + m)).join(', ')
})

const season = computed(() => obtention.value?.season ? t('main.season_name_' + obtention.value.season) : '')
</script>

<style lang="scss" scoped>
	// Same rows as the recipes of "Used to craft", under the same kind of header.
	.rows {
		padding-bottom: 4px;
		> div { padding: 3px 8px; }
	}
</style>
