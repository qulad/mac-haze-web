<script setup lang="ts">
const onboarding = useOnboardingStore()
const downloads  = useDownloadsStore()
const { invoke }  = useTauri()

onMounted(async () => {
  onboarding.startListening()
  downloads.startListening()
  // Install native SteamCMD on first launch (no-op if already installed)
  invoke('setup_steamcmd').catch(() => {})
  await onboarding.init()
})
</script>

<template>
  <NuxtPage />
</template>
