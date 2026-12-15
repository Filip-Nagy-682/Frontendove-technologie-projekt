<script setup lang="ts">
  import Navbar from './components/Navbar.vue';
  import { RouterView } from 'vue-router'
  import { useStore } from './stores/store.ts';

  const store = useStore();
</script>

<template>
  <body :class='"body" + store.setDarkStyle'>
    <Navbar />

    <RouterView :key="$route.fullPath" />
  </body>
</template>

<style scoped>
@font-face {
    font-family: "THBiolinum";
    src: url("/assets/font/THBiolinum.ttf");
}

body
{
  font-family: "THBiolinum";
}

.body
{
  color: black;
}

.body-dark
{
  color: white;
}
</style>