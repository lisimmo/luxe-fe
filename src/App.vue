<template>
  <div>
    <router-view/>
  </div>
</template>

<script setup lang="ts">
import {ApiClient} from "@/apis/commons.ts";
import {onBeforeMount} from "vue";
import {useAuthStore} from "@/store/authStore.ts";

const authStore = useAuthStore();

onBeforeMount(() => {
  if (authStore.isLoggedIn && ApiClient.bearerInstance == null) {
    ApiClient.setBearerInstance(authStore.token!);
    authStore.getMeAction();
  }
})
</script>



<style scoped>

</style>
