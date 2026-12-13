<script setup lang="ts">
    import Media from './Media.vue';
    
    const props = defineProps({
        category:  { type: Object, required: true }
    })
</script>

<template>
    <h2 class="charlist-category">
        {{ props.category.name }}
    </h2>
    <div class="accordion" :id="props.category.id">
        <Media v-for="media in props.category.media"
            :media="media" :categoryID="props.category.id" />
    </div>
    <hr>
</template>

<style scoped>
.charlist-category
{
    text-align: center;
    font-size: 50px;
}
</style>