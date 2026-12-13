<script setup lang="ts">
    const props = defineProps({
        heading:    { type: String, required: true},
        items:      { type: Array, required: true}
    })
</script>

<template>
    <h2>
        {{ props.heading }}
    </h2>
    <ul>
        <li v-for="item in items"
        v-html="item">

        </li>
    </ul>
    <hr>
</template>

<style>
h2
{
    text-align: center;
    font-size: 50px;
}

ul
{
    font-size: 30px;
}

a
{
    color: #B30000;
}

a:hover
{
    color: #480000;
}
</style>