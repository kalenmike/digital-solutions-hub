<script setup lang="ts">
const { data: caseStudies } = await useAsyncData("caseStudies", () =>
  queryCollection("caseStudies").all(),
);

useSeoMeta({
  title: "Case Studies - Our Work",
  description:
    "Explore how we've helped businesses across industries achieve measurable results through custom digital solutions.",
});
</script>

<template>
  <div>
    <UPageSection class="py-20 sm:py-24">
      <div class="text-center max-w-3xl mx-auto">
        <div v-scroll-animate class="fade-slide-up">
          <UBadge color="primary" variant="solid" class="mb-4">
            PROVEN RESULTS
          </UBadge>
        </div>
        <h1
          v-scroll-animate
          class="fade-slide-up text-4xl sm:text-5xl lg:text-6xl font-bold text-default mb-6"
          style="animation-delay: 100ms"
        >
          Case Studies
        </h1>
        <p
          v-scroll-animate
          class="fade-slide-up text-lg text-muted max-w-2xl mx-auto"
          style="animation-delay: 200ms"
        >
          Explore how we've helped businesses across industries transform their
          digital presence, streamline operations, and achieve measurable
          growth.
        </p>
      </div>
    </UPageSection>

    <div class="space-y-6 sm:space-y-8 pb-20 sm:pb-24 max-w-6xl mx-auto px-4">
      <template v-if="caseStudies">
        <div
          v-for="(study, index) in caseStudies"
          :key="study.path"
          v-scroll-animate
          class="fade-slide-up group"
          :style="{ animationDelay: `${(index + 1) * 100}ms` }"
        >
          <article
            class="relative overflow-hidden rounded-2xl border border-default bg-default transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/30"
          >
            <div
              class="flex flex-col lg:flex-row"
              :class="{ 'lg:flex-row-reverse': index % 2 === 1 }"
            >
              <div class="w-full lg:w-1/2 relative aspect-video lg:aspect-auto overflow-hidden">
                <img
                  :src="study.coverImage"
                  :alt="study.title"
                  class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  class="absolute inset-0 bg-gradient-to-t from-default/90 to-transparent lg:hidden"
                />
              </div>

              <div class="w-full lg:w-1/2 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                <div class="flex flex-wrap gap-2 mb-4">
                  <UBadge color="neutral" variant="soft" size="sm">
                    {{ study.industry }}
                  </UBadge>
                  <UBadge color="neutral" variant="soft" size="sm">
                    {{ study.size }}
                  </UBadge>
                </div>

                <h2 class="text-2xl sm:text-3xl font-bold text-default mb-3">
                  {{ study.title }}
                </h2>

                <p class="text-muted mb-6 line-clamp-3">
                  {{ study.description }}
                </p>

                <div class="flex flex-wrap gap-2 mb-6">
                  <UButton
                    v-for="tag in study.tags.slice(0, 3)"
                    variant="ghost"
                    size="xs"
                    class="text-muted"
                  >
                    {{ tag }}
                  </UButton>
                </div>

                <div>
                  <UButton
                    color="primary"
                    variant="ghost"
                    trailing-icon="i-lucide-arrow-right"
                    :to="study.path"
                    class="group-hover:translate-x-1 transition-transform"
                  >
                    View Case Study
                  </UButton>
                </div>
              </div>
            </div>
          </article>
        </div>
      </template>
    </div>

    <UPageSection class="pb-20 sm:pb-24">
      <UPageCTA
        title="Ready to achieve similar results?"
        description="Let's discuss how we can help transform your business with tailored digital solutions."
        variant="subtle"
        :links="[
          {
            label: 'Start a Conversation',
            to: '/contact',
            trailingIcon: 'i-lucide-arrow-right',
            color: 'primary',
          },
        ]"
      >
        <template #links>
          <div
            class="flex flex-col sm:flex-row gap-4 items-center justify-center"
          >
            <UButton
              label="Get In Touch"
              to="/contact"
              trailing-icon="i-lucide-arrow-right"
              size="lg"
              color="primary"
            />
            <UButton
              label="View Our Services"
              to="/#services"
              variant="ghost"
              size="lg"
            />
          </div>
        </template>
      </UPageCTA>
    </UPageSection>
  </div>
</template>
