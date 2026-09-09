<script setup lang="ts">
const { data: posts } = await useAsyncData("posts", () =>
  queryCollection("blog").order("date", "DESC").all(),
);

const allTags = computed(() => {
  const tags = new Set<string>();
  posts.value?.forEach((post) => {
    post.tags.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags).sort();
});

const selectedTag = ref<string | null>(null);

const filteredPosts = computed(() => {
  if (!selectedTag.value) return posts.value;
  return posts.value?.filter((post) => post.tags.includes(selectedTag.value!));
});

const featuredPost = computed(() => filteredPosts.value?.[0]);
const gridPosts = computed(() => filteredPosts.value?.slice(1) ?? []);

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
};

const slugify = (str: string) => str.toLowerCase().replaceAll(" ", "-");
</script>

<template>
  <div class="relative">
    <div class="absolute inset-0 -z-10 overflow-hidden">
      <div
        class="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-primary-500/10 to-transparent rounded-full blur-3xl"
      />
    </div>

    <UPageSection :ui="{ container: 'flex flex-col lg:grid py-8 sm:py-12 lg:py-16 gap-8' }">
      <div class="text-center max-w-3xl mx-auto">
        <UBadge variant="subtle" color="primary" class="mb-6">Blog</UBadge>
        <h1
          class="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight mb-6"
        >
          Insights & <span class="text-primary-500">Ideas</span>
        </h1>
        <p
          class="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed mb-8"
        >
          Practical strategies, expert tips, and industry insights to help you
          navigate the digital landscape.
        </p>

        <div v-if="allTags.length" class="flex flex-wrap justify-center gap-2">
          <UButton
            :color="!selectedTag ? 'primary' : 'neutral'"
            :variant="!selectedTag ? 'solid' : 'ghost'"
            size="sm"
            @click="selectedTag = null"
          >
            All
          </UButton>
          <UButton
            v-for="tag in allTags"
            :key="tag"
            :color="selectedTag === tag ? 'primary' : 'neutral'"
            :variant="selectedTag === tag ? 'solid' : 'ghost'"
            size="sm"
            :to="`/blog/tags/${slugify(tag)}`"
          >
            {{ tag }}
          </UButton>
        </div>
      </div>
    </UPageSection>

    <UPageSection v-if="featuredPost" :ui="{ container: 'flex flex-col lg:grid gap-8' }">
      <h2 class="text-2xl font-bold mb-6 flex items-center gap-3">
        <UIcon name="i-lucide-sparkles" class="text-primary-500 h-6 w-6" />
        Featured
      </h2>
      <div
        class="group relative overflow-hidden rounded-2xl bg-card border border-border"
      >
        <div class="grid md:grid-cols-2 gap-0">
          <div
            class="relative aspect-[16/10] md:aspect-auto md:min-h-[400px] overflow-hidden"
          >
            <img
              :src="featuredPost.ogImage"
              :alt="featuredPost.title"
              class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden"
            />
          </div>
          <div class="p-8 md:p-12 flex flex-col justify-center">
            <div class="flex flex-wrap gap-2 mb-4">
              <UBadge
                v-for="tag in featuredPost.tags.slice(0, 2)"
                :key="tag"
                variant="subtle"
                color="primary"
                size="sm"
              >
                {{ tag }}
              </UBadge>
            </div>
            <NuxtLink :to="featuredPost.path">
              <h3
                class="text-2xl md:text-3xl font-bold mb-3 group-hover:text-primary-500 transition-colors"
              >
                {{ featuredPost.title }}
              </h3>
            </NuxtLink>
            <p class="text-gray-500 dark:text-gray-400 mb-6 line-clamp-2">
              {{ featuredPost.description }}
            </p>
            <div
              class="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400"
            >
              <span class="flex items-center gap-1.5">
                <UIcon name="i-lucide-calendar" class="h-4 w-4" />
                {{ formatDate(featuredPost.date) }}
              </span>
              <span class="flex items-center gap-1.5">
                <UIcon name="i-lucide-clock" class="h-4 w-4" />
                {{ featuredPost.readingTime }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </UPageSection>

    <UPageSection :ui="{ container: 'flex flex-col lg:grid py-8 sm:py-12 lg:py-16 gap-8' }">
      <div class="flex items-center justify-between mb-8">
        <h2 class="text-2xl font-bold flex items-center gap-3">
          <UIcon
            :name="selectedTag ? 'i-lucide-tag' : 'i-lucide-file-text'"
            class="text-primary-500 h-6 w-6"
          />
          {{ selectedTag ? `${selectedTag} Articles` : "Latest Articles" }}
        </h2>
        <p class="text-sm text-gray-500">
          {{ gridPosts.length }} article{{ gridPosts.length === 1 ? "" : "s" }}
        </p>
      </div>

      <div
        v-if="gridPosts.length"
        class="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <NuxtLink
          v-for="(post, index) in gridPosts"
          :key="post.path"
          :to="post.path"
          class="group relative overflow-hidden rounded-xl bg-card border border-border hover:border-primary-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/10"
        >
          <div class="relative aspect-[16/10] overflow-hidden">
            <img
              :src="post.ogImage"
              :alt="post.title"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
            />
            <div class="absolute bottom-3 left-3 flex gap-2">
              <UBadge
                v-for="tag in post.tags.slice(0, 2)"
                :key="tag"
                variant="solid"
                color="primary"
                size="xs"
              >
                {{ tag }}
              </UBadge>
            </div>
          </div>
          <div class="p-5">
            <h3
              class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-primary-500 transition-colors"
            >
              {{ post.title }}
            </h3>
            <p
              class="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4"
            >
              {{ post.description }}
            </p>
            <div
              class="flex items-center gap-3 text-xs text-gray-400 dark:text-gray-500"
            >
              <span class="flex items-center gap-1">
                <UIcon name="i-lucide-calendar" class="h-3.5 w-3.5" />
                {{ formatDate(post.date) }}
              </span>
              <span class="flex items-center gap-1">
                <UIcon name="i-lucide-clock" class="h-3.5 w-3.5" />
                {{ post.readingTime }}
              </span>
            </div>
          </div>
        </NuxtLink>
      </div>

      <div v-else-if="!gridPosts.length" class="text-center py-16">
        <UIcon
          name="i-lucide-search-x"
          class="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4"
        />
        <h3 class="text-xl font-bold mb-2">No articles found</h3>
        <p class="text-gray-500 mb-6">
          Try selecting a different tag or browse all articles.
        </p>
        <UButton color="primary" @click="selectedTag = null">
          View All Articles
        </UButton>
      </div>
    </UPageSection>

    <UPageSection :ui="{ container: 'flex flex-col lg:grid py-8 sm:py-12 lg:py-16 gap-8' }">
      <div class="text-center">
        <div
          class="inline-flex items-center justify-center p-4 rounded-2xl bg-primary-500/10 mb-6"
        >
          <UIcon name="i-lucide-rocket" class="h-8 w-8 text-primary-500" />
        </div>
        <h2 class="text-2xl md:text-3xl font-bold mb-4">
          Need help with your digital project?
        </h2>
        <p class="text-gray-500 dark:text-gray-400 mb-8 max-w-xl mx-auto">
          Let's discuss how to bring your ideas to life. Get expert guidance on
          strategy, development, and digital transformation.
        </p>
        <UButton
          size="lg"
          color="primary"
          to="/contact"
          trailing-icon="i-lucide-arrow-right"
        >
          Get in Touch
        </UButton>
      </div>
    </UPageSection>
  </div>
</template>
