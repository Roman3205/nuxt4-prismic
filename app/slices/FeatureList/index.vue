<script setup lang="ts">
import type { Content } from "@prismicio/client";

// The array passed to `getSliceComponentProps` is purely optional.
// Consider it as a visual hint for you when templating your slice.
defineProps(
  getSliceComponentProps<Content.FeatureListSlice>([
    "slice",
    "index",
    "slices",
    "context",
  ]),
);
</script>

<template>
<UPageSection id="features" :title="$prismic.asText(slice.primary.title)">
<template #description>
  <PrismicRichText :field="slice.primary.description" />	
</template>
<UPageGrid>
	
	<UPageCard v-for="item in slice.primary.features" :key="$prismic.asText(item.title)" :icon="item.icon" :title="$prismic.asText(item.title)">
  <template #description>
	<PrismicRichText :field="item.description" />
  </template>

	</UPageCard>
</UPageGrid>
</UPageSection>
</template>
