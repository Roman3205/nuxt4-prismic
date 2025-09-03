<template>
  <SliceSimulator #default="{ slices }">
        <UMain>
    <SliceZone :slices="slices" :components="components" />

    </UMain>
  </SliceSimulator>
</template>

<script setup lang="ts">
import { SliceSimulator } from "@slicemachine/adapter-nuxt/simulator";
import { components } from "~/slices";
</script>
