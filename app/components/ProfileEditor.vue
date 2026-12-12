<script setup lang="ts">
import { jobs } from '~/data/portfolio'

const { t } = useI18n()
const files = [
  {
    id: 'ts', name: 'profile.ts',
    lines: [
      'const developer = {',
      "  name: 'Steff Beckers',",
      "  location: 'Tessenderlo-Ham, BE',",
      "  company: '" + jobs[0]!.company + "',",
      "  stack: ['.NET', 'Angular', 'Nuxt'],",
      '  codingSince: 2016,',
      '} as const',
    ],
  },
  {
    id: 'cs', name: 'Career.cs',
    lines: [
      'var career = new[]',
      '{',
      ...jobs.map(job => '    (' + job.start.slice(0, 4) + ', "' + job.company + '"),'),
      '};',
    ],
  },
  {
    id: 'json', name: 'stack.json',
    lines: [
      '{',
      '  "backend": ["C#", ".NET"],',
      '  "frontend": ["Angular", "Nuxt"],',
      '  "language": "TypeScript",',
      '  "cloud": "Azure",',
      '  "containers": "Kubernetes"',
      '}',
    ],
  },
]

function tokenize(line: string) {
  const pattern = /('[^']*'|"[^"]*"|\b(?:const|as|new|var)\b|\d+|\w+(?=:)|[[\]{}()])/g
  return line.split(pattern).filter(Boolean).map((text) => {
    let kind = ''
    if (/^['"]/.test(text)) kind = line.includes(text + ':') ? 'property' : 'string'
    else if (/^(const|as|new|var)$/.test(text)) kind = 'keyword'
    else if (/^\d+$/.test(text)) kind = 'number'
    else if (/^\w+$/.test(text)) kind = 'property'
    else if (/^[[\]{}()]$/.test(text)) kind = 'bracket'
    return { text, kind }
  })
}

const feedback = ref('')
let reset: ReturnType<typeof setTimeout>

async function copyCode() {
  const current = document.querySelector('.editor [role="tab"][aria-selected="true"]')
  const file = files.find(item => item.id === current?.id)
  if (!file) return

  try {
    await navigator.clipboard.writeText(file.lines.join('\n'))
    feedback.value = t('copied')
  }
  catch {
    feedback.value = t('failed')
  }
  clearTimeout(reset)
  reset = setTimeout(() => { feedback.value = '' }, 2000)
}

onBeforeUnmount(() => clearTimeout(reset))
</script>

<template>
  <div class="editor ly-piece" data-visual>
    <div class="editor__bar">
      <div class="signals" aria-hidden="true"><i /><i /><i /></div>
      <div class="files" role="tablist" :aria-label="t('files')">
        <button
          v-for="(file, index) in files" :id="file.id" :key="file.id" type="button" role="tab"
          :aria-controls="'panel-' + file.id" :aria-selected="index === 0" :tabindex="index ? -1 : 0"
        >
          <img v-if="file.id === 'ts'" src="/assets/icons/typescript.svg" data-icon="typescript" width="15" height="15" alt="">
          <span v-else :class="'file-' + file.id" aria-hidden="true">{{ file.id === 'cs' ? 'C#' : '{}' }}</span>
          {{ file.name }}
        </button>
      </div>
      <button class="copy" type="button" :aria-label="t('copy')" :title="t('copy')" @click="copyCode">
        <span role="status">{{ feedback }}</span>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path v-if="feedback === t('copied')" d="m4 12 5 5L20 6" />
          <g v-else><rect x="8" y="8" width="12" height="13" rx="2" /><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2" /></g>
        </svg>
      </button>
    </div>
    <div
      v-for="(file, index) in files" :id="'panel-' + file.id" :key="file.id" role="tabpanel"
      :aria-labelledby="file.id" :hidden="index !== 0" tabindex="0" class="editor__body"
    >
      <code v-for="(line, number) in file.lines" :key="number" class="line"><span v-for="(token, i) in tokenize(line)" :key="i" :class="token.kind">{{ token.text }}</span></code>
    </div>
  </div>
</template>
