<script setup lang="ts">
    import CharacterCard from './CharacterCard.vue';
    import { useStore } from '@/stores/store.ts';
    
    const props = defineProps({
        media:      { type: Object, required: true },
        categoryID: { type: String, required: true }
    })

    const store = useStore();
    const assetBase = import.meta.env.BASE_URL;
</script>

<template>
    <div :class='"accordion-item accordion-item" + store.setDarkStyle'>
        <h2 class="accordion-header">
            <button :class='"accordion-button collapsed accordion-button" + store.setDarkStyle' type="button" data-bs-toggle="collapse" :data-bs-target="'#' + props.media.id" aria-expanded="true" :aria-controls="props.media.id">
                {{ props.media.name }}
            </button>
        </h2>
        <div :id="props.media.id" class="accordion-collapse collapse">
            <div class="accordion-body">
                <CharacterCard v-for="chara in props.media.chars"
                    :chara="chara" :folderPath="`${assetBase}assets/img/chara/${props.categoryID}/${props.media.id}`" />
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

.accordion-button-dark
{
    color:white;
    background-color: #212529;
}

.accordion-button-dark::after
{
    background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%23ffffff' stroke-linecap='round' stroke-linejoin='round'%3e%3cpath d='m2 5 6 6 6-6'/%3e%3c/svg%3e");
}

.accordion-body
{
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 5px;
}

.accordion-item-dark
{
    background-color: #2C3034;
    color:white;
}
</style>