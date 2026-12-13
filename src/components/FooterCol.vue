<script setup lang="ts">
    const props = defineProps({
        text:   { type: String, required: true}
    });
</script>

<template>
    <div class="col-sm-12 col-lg-2 py-3">
        <p>
            {{ props.text }}
        </p>
    </div>
</template>

<style scoped>

</style>