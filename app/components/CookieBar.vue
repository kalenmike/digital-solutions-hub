<script setup lang="ts">
const {
  showBanner,
  acceptAll,
  rejectNonEssential,
  openPreferences,
} = useCookieConsent()
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="translate-y-full opacity-0"
    enter-to-class="translate-y-0 opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="translate-y-0 opacity-100"
    leave-to-class="translate-y-full opacity-0"
  >
    <div
      v-if="showBanner"
      class="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-t border-default"
    >
      <UContainer class="py-4 md:py-6">
        <div
          class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        >
          <div class="flex-1 pr-4">
            <p class="text-sm text-(--ui-text-highlighted) font-medium mb-1">
              We value your privacy
            </p>
            <p class="text-sm text-muted">
              We use cookies to enhance your browsing experience, serve
              personalized content, and analyze our traffic. By clicking
              "Accept All", you consent to our use of cookies.
              <UButton
                variant="link"
                color="primary"
                size="sm"
                class="p-0 h-auto text-sm font-medium"
                @click="openPreferences"
              >
                Manage Preferences
              </UButton>
            </p>
          </div>

          <div
            class="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0"
          >
            <UButton
              color="neutral"
              variant="outline"
              size="lg"
              class="flex-1 sm:flex-none justify-center"
              @click="rejectNonEssential"
            >
              Reject Non-Essential
            </UButton>
            <UButton
              color="primary"
              variant="solid"
              size="lg"
              class="flex-1 sm:flex-none justify-center"
              @click="acceptAll"
            >
              Accept All
            </UButton>
          </div>
        </div>
      </UContainer>
    </div>
  </Transition>
</template>
