<script setup>
defineProps({ paragraphs: { type: Array, default: () => [] } })
</script>

<template>
  <section class="section" id="chi-sono">
    <h2>Chi sono</h2>
    <p v-for="(p, i) in paragraphs" :key="i">{{ p }}</p>
  </section>
</template>
