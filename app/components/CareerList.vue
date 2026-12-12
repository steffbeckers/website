<script setup lang="ts">
import { contact, jobs } from '~/data/portfolio'

const { t, locale } = useI18n()
function month(period: string) {
  return new Intl.DateTimeFormat(locale.value === 'nl' ? 'nl-BE' : 'en-GB', {
    month: 'short', timeZone: 'UTC',
  }).format(new Date(period + '-01')).replace('.', '')
}

const stack = [
  ['dotnet', '.NET'], ['angular', 'Angular'], ['typescript', 'TypeScript'],
  ['nuxt', 'Nuxt'], ['azure', 'Azure'], ['kubernetes', 'Kubernetes'],
]
</script>

<template>
  <section id="experience" class="section" aria-labelledby="experience-title">
    <div class="wrap">
      <div class="heading-row">
        <div>
          <h2 id="experience-title">{{ t('experience') }}</h2>
          <p>{{ t('education') }}</p>
        </div>
        <a class="link" :href="contact.linkedin">LinkedIn <ArrowIcon /></a>
      </div>
      <table class="career" aria-labelledby="experience-title">
        <tbody data-moment="counter-rolls">
          <tr v-for="job in jobs" :key="job.company">
            <th scope="row">
              <img :src="'/assets/img/employers/' + job.logo" :width="job.width" :height="job.height" loading="lazy" :alt="job.company">
            </th>
            <td>
              <h3 class="t-card">{{ job.role }}</h3>
              <p>{{ t(job.description) }}</p>
            </td>
            <td class="period">{{ month(job.start) }} <span data-count>{{ job.start.slice(0, 4) }}</span> – {{ job.until ? month(job.until) + ' ' + job.until.slice(0, 4) : t('now') }}</td>
          </tr>
        </tbody>
      </table>
      <ul class="stack" :aria-label="t('stack')">
        <li v-for="[icon, label] in stack" :key="icon">
          <img :data-icon="icon" :src="'/assets/icons/' + icon + '.svg'" width="25" height="25" loading="lazy" alt="">
          {{ label }}
        </li>
      </ul>
    </div>
  </section>
</template>
