<script setup lang="ts">
import type { Content } from "@prismicio/client";

// The array passed to `getSliceComponentProps` is purely optional.
// Consider it as a visual hint for you when templating your slice.
defineProps(
  getSliceComponentProps<Content.LandingCtaSlice>([
    "slice",
    "index",
    "slices",
    "context",
  ]),
);
</script>

<template>
<UPageSection>
	<UPageCTA :title="$prismic.asText(slice.primary.title)">
<template #description>
  <PrismicRichText :field="slice.primary.description" />
</template>
<template #links>
	<UButton v-for="item in slice.primary.actions" 
	:key="item.label" 
	size="lg" :icon="item.icon" :color="item.color" :to="$prismic.asLink(item.link)" target="_blank">
  {{ item.label }}
</UButton>
</template>
</UPageCTA>
</UPageSection>
</template>
