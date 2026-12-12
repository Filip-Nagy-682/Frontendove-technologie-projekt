<script setup lang="ts">
  import { RouterLink, RouterView } from 'vue-router'
  import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <!--Navbar-->
  <body>
    <header>
      <!--Links-->
      <div class="container-fluid text-white text-center header">
        <div class="row justify-content-center py-2">
          <div class="col-sm-12 col-lg-2 py-2 header-link-container">
            <a class="btn header-link" href="page/contact.html">Contact</a>
            <!--RouterLink to="/contact">Contact</RouterLink-->
          </div>
          <div class="col-sm-12 col-lg-2 py-2 header-link-container">
            <a class="btn header-link" href="page/character list.html">Character list</a>
          </div>
          <div class="col-sm-12 col-lg-2 py-2 header-link-container">
            <a class="btn header-link" href="page/sources.html">Sources</a>
          </div>
        </div>
      </div>

      <!--Logo-->
      <img src="../src/assets/img/logo.png" alt="Logo" class="header-image">
    </header>

    <RouterView />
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

.header
{
  position: fixed;
  background-color: #B30000;
  width: 100%;
  height: 84px;
  z-index: 1001;
}

.header-link-container
{
  display:block;
}

.header-link
{
  font-size: 25px;
  width: 150px;
}

.header-link:hover
{
  background-color: #480000;
}

.header-image
{
  position:fixed;
  top: 10px;
  left: 10px;
  width: 64px;
  z-index: 1002;
}
</style>