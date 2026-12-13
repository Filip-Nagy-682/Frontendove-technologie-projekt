<script setup lang="ts">
    import data from '../assets/data.json';

    import Paragraph from '@/components/home/Paragraph.vue';
    import MediaCarousel from '@/components/home/MediaCarousel.vue';
    import Reimu from '@/components/home/Reimu.vue';
</script>

<template>
    <MainContainer>
        <div class="container-fluid home-banner">
            <h1>Touhou Project</h1>
        </div>
        <ContentContainer>
            <Paragraph v-for="paragraph in data.paragraphs"
                :paragraph="paragraph" />
            <div class="row">
                <div class="col-lg-12 col-xl-4"
                    v-for="media in data.media">
                    <MediaCarousel :media="media" />
                </div>
            </div>
            <hr>
            <Reimu />
        </ContentContainer>
    </MainContainer>

    <Footer />
</template>

<style scoped>
.content-container
{
    background-color: white;
}

hr
{
    margin-top: 25px;
    margin-bottom: 75px;
}

.home-banner
{
    align-content: center;
    width: 100%;
    height: 250px;
    background-image: url("../assets/img/home/banner.png");
    background-attachment:scroll;
    background-size: 100%;
}

h1
{
  font-size: 90px;
  color: white;
  text-align: center;
}
</style>