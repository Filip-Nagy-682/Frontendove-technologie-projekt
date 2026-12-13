<script setup lang="ts">
    import CharacterCard from './CharacterCard.vue';
    
    const props = defineProps({
        media:      { type: Object, required: true },
        categoryID: { type: String, required: true }
    })
</script>

<template>
    <div class="accordion-item">
        <h2 class="accordion-header">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" :data-bs-target="'#' + props.media.id" aria-expanded="true" :aria-controls="props.media.id">
                {{ props.media.name }}
            </button>
        </h2>
        <div :id="props.media.id" class="accordion-collapse collapse">
            <div class="accordion-body">
                <CharacterCard v-for="chara in props.media.chars"
                    :chara="chara" :folderPath="'../../src/assets/img/chara/' + props.categoryID + '/' + props.media.id" />
            </div>
        </div>
    </div>
</template>

<style scoped>
.accordion-button
{
    font-size: 30px;
    font-weight: bold;
}

.accordion-body
{
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 5px;
}
</style>