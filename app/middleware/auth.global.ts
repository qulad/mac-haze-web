export default defineNuxtRouteMiddleware((to) => {
  const onboarding = useOnboardingStore()

  const isOnboardingRoute = to.path.startsWith('/onboarding')

  if (!onboarding.isComplete && !isOnboardingRoute) {
    return navigateTo('/onboarding')
  }

  if (onboarding.isComplete && isOnboardingRoute) {
    return navigateTo('/library')
  }
})
