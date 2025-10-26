<script setup lang="ts">

</script>

<template>
  <div class="k-pill">
    <slot />
  </div>
</template>

<style scoped>
@reference "tailwindcss";

.k-pill {
  @apply rounded-full px-2 py-1 text-xs font-medium;
}
</style>
