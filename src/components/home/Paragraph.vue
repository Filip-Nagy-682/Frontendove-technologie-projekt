<script setup lang="ts">
    import { ref } from 'vue';
    
    const props = defineProps({
        paragraph:  { type: Object, required: true}
    })

    const assetBase = import.meta.env.BASE_URL;

    const rowAttrs = ref({});
    const paragraphAttrs = ref({
        class: "col-xl-" + props.paragraph.paragraphCols
    });
    const imgAttrs = ref({
        class: "col-xl-" + props.paragraph.imgCols
    });

    if (props.paragraph.reverse)
    {
        rowAttrs.value = {
            class: 'flex-wrap-reverse'
        };
    }
</script>

<template>
    <h2 class="home-paragraph-heading">
        {{ props.paragraph.heading }}
    </h2>
    <div class="row" :="rowAttrs">
        <div class="col-lg-12" :="imgAttrs"
            v-if="props.paragraph.reverse">
            <img :src="`${assetBase}assets/img/home/${props.paragraph.img}.png`" alt="" class="home-paragraph-image">
        </div>
        <div class="col-lg-12" :="paragraphAttrs">
            <span v-html="props.paragraph.text" class="home-paragraph-text"></span>
        </div>
        <div class="col-lg-12" :="imgAttrs"
            v-if="!props.paragraph.reverse">
            <img :src="`${assetBase}assets/img/home/${props.paragraph.img}.png`" alt="" class="home-paragraph-image">
        </div>
    </div>
    <hr>
</template>

<style scoped>
.home-paragraph-heading
{
    font-size: 50px;
    text-align: center;
}

.home-paragraph-text
{
  font-size: 30px;
  text-align: justify;
}

.home-paragraph-image
{
  width: 100%;
}

hr
{
    margin-top: 25px;
    margin-bottom: 75px;
}
</style>