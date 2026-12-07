<script setup>
defineProps({ links: { type: Array, default: () => [] } })
</script>

<template>
  <section class="section" id="link">
    <h2>Online</h2>
    <ul>
      <li v-for="l in links" :key="l.url">
        <a :href="l.url" target="_blank" rel="noopener">{{ l.label }}</a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
ul { list-style: none; padding: 0; margin: 0; }
li { border-bottom: 1px solid var(--bg-soft); }
a { display: block; padding: 1rem 0; font: 500 1.3rem var(--font-head); text-decoration: none; }
a:hover { color: var(--accent); }
</style>
