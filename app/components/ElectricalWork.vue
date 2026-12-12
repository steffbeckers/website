<script setup lang="ts">
import { contact } from '~/data/portfolio'
</script>

<template>
  <section id="electricity" class="section" aria-labelledby="electricity-title">
    <div class="wrap grid electrical">
      <div class="span-5">
        <h2 id="electricity-title">{{ $t('electricity') }}</h2>
        <p>{{ $t('training') }}</p>
        <ul>
          <li>
            <h3 class="t-card">{{ $t('small') }}</h3>
            <p>{{ $t('smallDetail') }}</p>
          </li>
          <li>
            <h3 class="t-card">{{ $t('future') }}</h3>
            <p>{{ $t('futureDetail') }}</p>
          </li>
        </ul>
        <a class="link" :href="'mailto:' + contact.email + '?subject=' + encodeURIComponent($t('small'))">{{ $t('discuss') }} <ArrowIcon /></a>
      </div>
      <figure class="span-6 start-7">
        <img src="/assets/img/photo-f198466012.webp"
          srcset="/assets/img/photo-f198466012-500.webp 500w, /assets/img/photo-f198466012-960.webp 960w, /assets/img/photo-f198466012.webp 1280w"
          sizes="(max-width: 1023px) 100vw, (max-width: 1440px) 50vw, 628px" width="1280" height="1917"
          :alt="$t('switchAlt')" loading="lazy" decoding="async" data-source="stand-in" data-subject="light switch">
      </figure>
    </div>
  </section>
</template>
