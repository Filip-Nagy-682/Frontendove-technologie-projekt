<script setup lang="ts">
    import SourceList from '@/components/sources/SourceList.vue';

    const listHeadings: Array<string> = [
        "Sources",
        "Information"
    ];

    const credits: Array<Array<string>> = [
        [
            'Covers of video games, music CDs, print works, and images of characters - from their respective pages on the <a href="https://en.touhouwiki.net/wiki/Touhou_Wiki">Touhou Wiki</a>.',
            'Reimu\'s sprites - ripped from <i>Unfinished Dream of All Living Ghost</i> by <a href="https://www.spriters-resource.com/pc_computer/touhoujuuouenunfinisheddreamofalllivingghost/asset/198501/">Katach314 on The Spriters Resource</a>.',
            'Magic circle - ripped from <i>Unconnected Marketeers</i> by me.'
        ],
        [
            '<a href="https://en.touhouwiki.net/wiki/Touhou_Wiki">The Touhou Wiki</a> - general information about the Touhou Project.',
            '<a href="https://getbootstrap.com/">The Bootstrap website</a> - documentation about Bootstrap.',
            '<a href="https://www.w3schools.com/">W3Schools</a> - help with JavaScript, specifically the hamburger menu and Reimu\'s animation.'
        ]
    ]
</script>

<template>
    <MainContainer>
        <ContentContainer>
            <!--Banner-->
            <SubpageBanner title="Sources" />
            <SourceList v-for="(heading, index) in listHeadings"
                :heading="heading" :items="credits[index]!"/>
            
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