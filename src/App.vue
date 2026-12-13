<script setup lang="ts">
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import TickerStrip from './components/TickerStrip.vue'
import ProductsSection from './components/ProductsSection.vue'
import OpenSourceSection from './components/OpenSourceSection.vue'
import PhilosophySection from './components/PhilosophySection.vue'
import AboutSection from './components/AboutSection.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <a class="skip-link" href="#main">跳到主要内容</a>
  <SiteHeader />
  <main id="main">
    <HeroSection />
    <TickerStrip />
    <ProductsSection />
    <OpenSourceSection />
    <PhilosophySection />
    <AboutSection />
  </main>
  <SiteFooter />
</template>
