<script setup lang="ts">
    const props = defineProps({
        chara:      { type: Object, required: true },
        folderPath: { type: String, required: true}
    })

    
</script>

<template>
    <div class="card text-center">
        <div class="card-header">
            <p v-if="props.chara.title != undefined" class="charlist-title">
                {{ props.chara.title }}
            </p>
            <h3 class="charlist-name">
                {{ props.chara.name }}
            </h3>
            <div class="charlist-bio">
                <p v-if="props.chara.species != undefined"><b>Species: </b>{{ props.chara.species }}</p>
                <p v-if="props.chara.ability != undefined"><b>Ability: </b>{{ props.chara.ability }}</p>
            </div>
        </div>
        <img :src="props.folderPath + '/' + props.chara.img + '.png'" class="card-img-top">
    </div>
</template>

<style scoped>
.card
{
    flex: 1;
    min-width: 300px;
    height: 100%;
    max-width: 400px;
}

.charlist-title
{
    font-size: 25px;
    font-style: italic;
    margin-bottom: -8px;
}

.charlist-name
{
    font-size: 35px;
    margin-bottom: 0px;
}

.charlist-bio p
{
    font-size: 20px;
    margin-bottom: 0px;
}
</style>