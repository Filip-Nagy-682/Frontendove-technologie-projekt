<script setup lang="ts">
    import { useStore } from '@/stores/store';

    const store = useStore();
</script>

<template>
    <div :class='"container-fluid col-sm-12 col-lg-11 content-container" + store.setDarkStyle'>
        <slot />
    </div>
</template>

<style scoped>
.content-container
{
    background-color: white;
}

.content-container-dark
{
    background-color: #1A1A1A;
}
</style>