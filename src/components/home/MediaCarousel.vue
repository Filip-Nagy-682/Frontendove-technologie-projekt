<script setup lang="ts">
    import { useStore } from '@/stores/store';
    
    const props = defineProps({
        media:  { type: Object, required: true}
    })

    const store = useStore();
    const assetBase = import.meta.env.BASE_URL;
</script>

<template>
    <div :class='"card text-center my-5 text-bg" + store.setDarkStyle'>
        <div class="card-header">
            <h2>{{ props.media.type }}</h2>
        </div>
        <div :id="props.media.id" :class="props.media.class">
            <div class="carousel-inner">
                <div v-for="(item, index) in props.media.items"
                    class="carousel-item" :class="index === 0 ? 'active' : ''">
                    <h4 v-if="props.media.ordered">{{ item.order }}</h4>
                    <h3>{{ item.name }}</h3>
                    <img :src="`${assetBase}assets/img/home/${props.media.type}/${item.img}.jpg`" alt="" class="home-carousel-image">
                </div>
            </div>
            <button class="carousel-control-prev" type="button" :data-bs-target = '"#" + props.media.id' data-bs-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Previous</span>
            </button>
            <button class="carousel-control-next" type="button" :data-bs-target = '"#" + props.media.id' data-bs-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="visually-hidden">Next</span>
            </button>
        </div>
    </div>
</template>

<style scoped>
.home-carousel-image
{
  width: 100%;
}
</style>