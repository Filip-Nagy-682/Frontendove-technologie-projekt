<script setup lang="ts">

</script>

<template>
    <main>
        <div class="container-fluid main-container">
            <slot />
        </div>
    </main>
</template>

<style scoped>
.main-container
{
  position: relative;
  width: 100%;
  background-color: #E5E5E5;
  padding: 0px;
  top: 84px;
}
</style>