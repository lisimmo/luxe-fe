<template>
  <aside
      :class="{
          'translate-x-0': isSidebarOpen,
          '-translate-x-full': !isSidebarOpen,
        }"
      class="sidebar"
      ref="sidebar"
  >
    <div class="px-4 py-4">
      <nav class="mt-5 space-y-1">
        <router-link
            v-for="item in navigation"
            :key="item.name"
            :to="item.href"
            class="flex items-center px-4 py-3 text-sm font-medium rounded-md group"
            :class="[
                $route.path === item.href
                  ? 'bg-pink-50 text-pink-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
              ]"
        >
          <component
              :is="item.icon"
              class="mr-3"
              :class="[
                  $route.path === item.href ? 'text-pink-500' : 'text-gray-400 group-hover:text-gray-500',
                ]"
              aria-hidden="true"
          />
          {{ item.name }}
        </router-link>
      </nav>
    </div>
  </aside>
</template>

<script setup lang="ts">

import {ref} from "vue";
import UsersIcon from "vue-material-design-icons/Account.vue";
import ChartBarIcon from "vue-material-design-icons/ChartBar.vue";
import CogIcon from "vue-material-design-icons/Cog.vue";
import GiftIcon from "vue-material-design-icons/Gift.vue";
import HomeIcon from "vue-material-design-icons/Home.vue";
import ShoppingBagIcon from "vue-material-design-icons/Shopping.vue";

interface Props {
  isSidebarOpen: boolean;
}

defineProps<Props>();
const emit = defineEmits(['update:isSidebarOpen'])
const sidebar = ref(null);

const navigation = [
  {name: 'Dashboard', href: '/', icon: HomeIcon},
  {name: 'Users', href: '/users', icon: UsersIcon},
  {name: 'Loyalty', href: '/loyalty', icon: GiftIcon},
  {name: 'Products', href: '/products', icon: ShoppingBagIcon},
  {name: 'Analytics', href: '/analytics', icon: ChartBarIcon},
  {name: 'Settings', href: '/settings', icon: CogIcon},
];

// useClickOutside(sidebar, () => {
//   emit('update:isSidebarOpen', false);
// });
</script>


<style scoped>
@reference "tailwindcss";

.sidebar {
  @apply fixed pt-20 top-0 bottom-0 left-0 z-30 w-64 transform bg-white border-r border-gray-200 overflow-y-auto;
  @apply transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0;
  @apply md:pt-0;
}
</style>
