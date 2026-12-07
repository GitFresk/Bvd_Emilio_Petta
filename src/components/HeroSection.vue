<script setup>
defineProps({ name: String, role: String, tagline: String, photo: String})
</script>

<template>
  <header class="section hero">
    <div class="hero-inner">
      <div class="hero-text">
        <p class="role">{{ role }}</p>
        <h1>{{ name }}</h1>
        <p class="tagline">{{ tagline }}</p>
      </div>
      <img v-if="photo" class="hero-photo" :src="photo" :alt="'Foto di ${name}'" />
    </div>
  </header>
</template>

<style scoped>
.hero-inner { display: flex; align-items: center; gap: 2rem; }
.hero-text { flex: 1; min-width: 0; }

.hero-photo {
  width: clamp(8rem, 26vw, 12rem);
  aspect-ratio: 1;
  object-fit: cover;        /* ritaglia senza deformare */
  border-radius: 50%;       /* togli questa riga per una foto quadrata */
  border: 1px solid black;
}

/* Su schermi stretti: foto sopra, testo sotto */
@media (max-width: 600px) {
  .hero-inner { flex-direction: column-reverse; align-items: flex-start; }
}

.hero h1 { font-size: clamp(3rem, 12vw, 6rem); font-weight: 800; letter-spacing: -.02em; margin-bottom: .3em; }
.role { color: var(--accent); font-weight: 500; margin: 0 0 .8em; }
.tagline { color: var(--muted); font-size: 1.2rem; max-width: 28ch; margin: 0; }
</style>
