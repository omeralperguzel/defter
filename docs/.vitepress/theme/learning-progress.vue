<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

const props = defineProps<{
  topics: { id: string; title: string; term?: string; link?: string }[]
}>()

const levels = ['Belirsiz', 'Az', 'Orta', 'Oturdu'] as const
type Level = typeof levels[number]

const selections = ref<Record<string, Level>>({})
const storageKey = (id: string) => `defter:transkriptomik:ilerleme:${id}`

onMounted(() => {
  try {
    for (const { id } of props.topics) {
      const saved = localStorage.getItem(storageKey(id))
      const level = levels.find((option) => option === saved)
      if (level) selections.value[id] = level
    }
  } catch {
    // Tarayıcı depolamayı engellerse seçimler açık sayfada kullanılabilir.
  }
})

function selectLevel(id: string, event: Event) {
  const value = (event.target as HTMLSelectElement).value
  const level = levels.find((option) => option === value)
  if (!level) return

  selections.value[id] = level
  try {
    localStorage.setItem(storageKey(id), level)
  } catch {
    // Seçim sayfada gösterilmeye devam eder.
  }
}
</script>

<template>
  <ul class="learning-progress">
    <li v-for="topic in topics" :key="topic.id">
      <span>
        <a v-if="topic.link" :href="withBase(topic.link)">{{ topic.title }}</a>
        <template v-else>{{ topic.title }}</template>
        <span v-if="topic.term" class="learning-progress-term"> ({{ topic.term }})</span>
      </span>
      <select
        :aria-label="`${topic.title} öğrenme düzeyi`"
        :value="selections[topic.id] ?? 'Belirsiz'"
        @change="selectLevel(topic.id, $event)"
      >
        <option v-for="level in levels" :key="level" :value="level">{{ level }}</option>
      </select>
    </li>
  </ul>
</template>

<style scoped>
.learning-progress {
  padding: 0;
  list-style: none;
}

.learning-progress li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 16px;
  padding: 8px 0;
  border-bottom: 1px solid var(--vp-c-divider);
}

.learning-progress-term {
  color: var(--vp-c-text-2);
}

.learning-progress select {
  min-width: 7rem;
  padding: 4px 8px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  appearance: auto;
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

.learning-progress select:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
</style>
