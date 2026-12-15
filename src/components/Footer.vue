<script setup lang="ts">
    import FooterCol from './FooterCol.vue';
    import { ref } from 'vue';
    import { useRoute } from 'vue-router';

    import data from '../data.json';

    const route = useRoute();
    
    const colTexts = ref([
        "This website was made as the final project for my frontend technologies class.",
        "",
        "It was made with a combination of Vue, Vue Router, Pinia, and the Bootstrap framework."
    ]);

    for (let i: number = 0; i < data.footerTexts.length; i++) {
        if (route.path === data.footerTexts[i]?.path)
        {
            colTexts.value[1] = data.footerTexts[i]?.text!;
        }
    }
</script>

<template>
    <footer>
        <div class="container-fluid text-center">
            <div class="row justify-content-center">
                <FooterCol v-for="colText in colTexts"
                    :text="colText" />
            </div>
        </div>

        <p class="copyright">
            © Filip Nagy 2026
        </p>
    
    </footer>
</template>

<style scoped>
footer
{
    background-color: #B30000;
    font-size: 20px;
    position: relative;
    width: 100%;
    bottom: 0%;
    margin-top: 84px;
    color: black;
}

.copyright
{
    text-align: center;
    font-size: 35px;
    margin-bottom: 0px;
}
</style>