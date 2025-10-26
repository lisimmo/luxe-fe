declare module 'vue-material-design-icons/*.vue' {
  import { DefineComponent } from 'vue';
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

// Explicit declarations for specific icons
declare module 'vue-material-design-icons/Magnify.vue';
declare module 'vue-material-design-icons/Plus.vue';
declare module 'vue-material-design-icons/Minus.vue';
// Add other icons as needed
