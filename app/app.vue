<script setup lang="ts">
const onboarding = useOnboardingStore()
const downloads  = useDownloadsStore()

onMounted(async () => {
  onboarding.startListening()
  downloads.startListening()
  await onboarding.init()
})
</script>

<template>
  <NuxtPage />
</template>
