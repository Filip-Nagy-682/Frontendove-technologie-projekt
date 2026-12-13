<script setup lang="ts">
    import Accordion from '@/components/charlist/Accordion.vue';

    import data from '@/assets/data.json'
</script>

<template>
    <MainContainer>
        <ContentContainer>
            <!--Banner-->
            <SubpageBanner title="Character list" subtitle="A collection of all characters appearing in Touhou, sorted by order of first appearance"/>

            <Accordion v-for="media in data.charListData" 
            :category="media" />
            <hr>
        </ContentContainer>
    </MainContainer>
    <Footer />
</template>

<style scoped>
hr
{
    margin-top: 25px;
    margin-bottom: 75px;
}
</style>