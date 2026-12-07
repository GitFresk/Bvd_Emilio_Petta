<script setup>
import { profile } from './data/profile'
import { useScrollState } from './composables/useScrollState'
import ShakerScene from './components/ShakerScene.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import LinksSection from './components/LinksSection.vue'
import ContactsSection from './components/ContactsSection.vue'

const { scrolling, atBottom } = useScrollState()
</script>

<template>
  <ShakerScene :scrolling="scrolling" :at-bottom="atBottom" />
  <main>
    <HeroSection :name="profile.name" :role="profile.role" :tagline="profile.tagline" :photo="profile.photo" />
    <AboutSection :paragraphs="profile.about" />
    <LinksSection :links="profile.links" />
    <ContactsSection v-bind="{ name: profile.name, role: profile.role, phone: profile.phone, email: profile.email, city: profile.city }" />
  </main>
</template>
