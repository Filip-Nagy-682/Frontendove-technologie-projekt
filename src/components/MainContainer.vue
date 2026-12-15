<script setup lang="ts">
    import { useStore } from '@/stores/store';

    const store = useStore();
</script>

<template>
    <main>
        <div :class='"container-fluid main-container" + store.setDarkStyle'>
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

.main-container-dark
{
    position: relative;
    width: 100%;
    background-color: black;
    padding: 0px;
    top: 84px;
}
</style>