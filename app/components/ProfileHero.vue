<script setup lang="ts">
const { cv } = usePortfolio()

const editorPalette = {
  bg: '#0c1110', surface: '#174738', ink: '#bbe9d6',
  muted: '#285e4d', accent: '#29af80', accentInk: '#0c1110',
}
</script>

<template>
  <section class="hero hero--centred bg-mist" aria-labelledby="intro" data-enter>
    <div class="wrap">
      <div class="hero-text">
        <div class="hero__c">
          <div class="role" data-enter-whole>
            <svg width="25" height="22" viewBox="0 0 25 22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M7 6 1.5 11 7 16M18 6l5.5 5-5.5 5M15 2l-5 18" />
            </svg>
            Software developer
          </div>
          <h1 id="intro" data-enter-whole>Steff Beckers<span class="cursor" aria-hidden="true">_</span></h1>
          <p class="hero__lead">{{ $t('lead') }}</p>
          <div class="btn-row">
            <a class="btn btn--primary" href="#projects">{{ $t('projectsButton') }}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v17m-7-7 7 7 7-7" /></svg>
            </a>
            <a class="btn btn--secondary" :href="cv" download>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 16v4h16v-4" /></svg>
              {{ $t('download') }}
            </a>
          </div>
        </div>
        <div class="hero__window frame">
          <div class="frame__fx editor-ground" data-fx="grain-gradient" data-fx-seed="4" :data-fx-palette="JSON.stringify(editorPalette)" />
          <ProfileEditor />
        </div>
      </div>
    </div>
  </section>
</template>
