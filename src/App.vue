<script setup lang="ts">
  import { RouterView } from 'vue-router'
  import Navbar from './components/Navbar.vue';
</script>

<template>
  <body>
    <Navbar />

    <RouterView :key="$route.fullPath" />
  </body>
</template>

<style scoped>
@font-face {
    font-family: "THBiolinum";
    src: url("../src/assets/font/THBiolinum.ttf");
}

body
{
  font-family: "THBiolinum";
}

</style>