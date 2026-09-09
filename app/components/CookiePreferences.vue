<script setup lang="ts">
const {
  showModal,
  consent,
  cookieCategories,
  closePreferences,
  savePreferences,
} = useCookieConsent()

const localPreferences = ref({
  functional: consent.value.functional,
  analytics: consent.value.analytics,
  marketing: consent.value.marketing,
})

watch(
  showModal,
  (open) => {
    if (open) {
      localPreferences.value = {
        functional: consent.value.functional,
        analytics: consent.value.analytics,
        marketing: consent.value.marketing,
      }
    }
  },
)

const handleSave = () => {
  savePreferences(localPreferences.value)
  closePreferences()
}

const handleAcceptAll = () => {
  localPreferences.value = {
    functional: true,
    analytics: true,
    marketing: true,
  }
}

const handleRejectAll = () => {
  localPreferences.value = {
    functional: false,
    analytics: false,
    marketing: false,
  }
}
</script>

<template>
  <UModal
    v-model:open="showModal"
    title="Cookie Preferences"
    size="lg"
  >
    <template #body>
      <div class="space-y-6">
        <p class="text-sm text-muted">
          Manage your cookie preferences. Essential cookies are always enabled as
          they are necessary for the website to function properly.
        </p>

        <div class="space-y-4">
          <div
            v-for="category in cookieCategories"
            :key="category.id"
            class="p-4 rounded-lg border border-default bg-background/50"
          >
            <div class="flex items-start justify-between gap-4">
              <div class="flex-1">
                <div class="flex items-center gap-2 mb-1">
                  <span class="font-medium text-(--ui-text-highlighted)">
                    {{ category.name }}
                  </span>
                  <UBadge
                    v-if="category.required"
                    color="neutral"
                    variant="subtle"
                    size="xs"
                  >
                    Always Active
                  </UBadge>
                </div>
                <p class="text-sm text-muted">
                  {{ category.description }}
                </p>
              </div>

              <div class="shrink-0">
                <USwitch
                  v-if="category.id === 'necessary'"
                  :model-value="true"
                  disabled
                />
                <USwitch
                  v-else
                  v-model="localPreferences[category.id as keyof typeof localPreferences]"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row gap-3 pt-2">
          <UButton
            variant="outline"
            color="neutral"
            class="flex-1 justify-center"
            @click="handleRejectAll"
          >
            Reject All
          </UButton>
          <UButton
            variant="outline"
            color="neutral"
            class="flex-1 justify-center"
            @click="handleAcceptAll"
          >
            Accept All
          </UButton>
        </div>
      </div>
    </template>

    <template #footer>
      <div class="flex justify-end gap-3 w-full">
        <UButton variant="ghost" color="neutral" @click="closePreferences">
          Cancel
        </UButton>
        <UButton color="primary" @click="handleSave">
          Save Preferences
        </UButton>
      </div>
    </template>
  </UModal>
</template>
