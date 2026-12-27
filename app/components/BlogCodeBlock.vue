<script setup lang="ts">
const props = defineProps<{
  language?: string;
  filename?: string;
  icon?: string;
}>();

const languages: Record<string, { label: string; icon: string }> = {
  vue: { label: "Vue", icon: "i-carbon-logo-vue" },
  jsx: { label: "React", icon: "i-carbon-logo-react" },
  tsx: { label: "React · TypeScript", icon: "i-carbon-logo-react" },
  ts: { label: "TypeScript", icon: "i-carbon-code" },
  js: { label: "JavaScript", icon: "i-carbon-code" },
  http: { label: "HTTP", icon: "i-carbon-http" },
  json: { label: "JSON", icon: "i-carbon-json" },
  text: { label: "Text", icon: "i-carbon-text-long-paragraph" },
  shell: { label: "Shell", icon: "i-carbon-terminal" },
};

const display = computed(() => languages[props.language?.toLowerCase() ?? ""]);
</script>

<template>
  <ProsePre
    :language="props.language"
    :filename="filename || display?.label || props.language || 'Code'"
    :icon="icon || display?.icon || 'i-carbon-code'"
    :copy="{ variant: 'ghost', size: 'sm' }"
    :ui="{
      icon: props.language === 'vue' ? 'text-emerald-600' : 'text-secondary',
    }"
  >
    <slot />
  </ProsePre>
</template>
