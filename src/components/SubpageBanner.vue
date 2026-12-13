<script setup lang="ts">
    const props = defineProps({
        title:      { type: String, required: true },
        subtitle:   { type: String, default: null}
    })
</script>

<template>
    <div class="container-fluid banner">
        <h1>
            {{ props.title }}
        </h1>
        <p v-if="props.subtitle != null" class="subtitle">
            {{ props.subtitle }}
        </p>
    </div>
    <hr>
</template>

<style scoped>
.banner
{
    align-content: center;
    width: 100%;
    height: 250px;
}

h1
{
    font-size: 90px;
    text-align: center;
}

.subtitle
{
    text-align: center;
    font-size: 40px;
}

hr
{
    margin-top: 25px;
    margin-bottom: 75px;
}
</style>