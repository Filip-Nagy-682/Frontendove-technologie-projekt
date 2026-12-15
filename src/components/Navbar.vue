<script setup lang="ts">
    import { ref } from 'vue';
    import { useRoute } from 'vue-router';
    import data from '../data.json';
    import { onRouteRendered } from 'vue-router/experimental';
    import { useStore } from '@/stores/store';

    const route = useRoute();
    const navbarLinks = ref();
    const store = useStore();

    onRouteRendered(() =>
    {
        navbarLinks.value = [["", ""], ["", ""], ["", ""]];

        for (let i: number = 0; i < data.navbarLinks.length; i++)
        {
            const link = data.navbarLinks[i];

            if (link?.path === route.path)
            {
                navbarLinks.value[i].path = "/home";
                navbarLinks.value[i].text = "Home";
            }
            else
            {
                navbarLinks.value[i].path = link?.path;
                navbarLinks.value[i].text = link?.text;
            }
        }
    })
</script>
    
<template>
    <!--button @click="store.toggleDarkMode()">
            Dark mode
        </button-->
    
    <header>
        <div class="container-fluid text-white text-center header">
            <div class="row justify-content-center py-2">
                <div class="col-sm-12 col-lg-2 py-2 header-link-container"
                    v-for="link in navbarLinks">
                    <RouterLink :to="link.path" class="btn header-link">{{ link.text }}</RouterLink>
                </div>
            </div>
        </div>

        <img src="/assets/img/logo.png" alt="Logo" class="header-image" @click="store.toggleDarkMode()">
    </header>
</template>

<style scoped>
.header
{
    position: fixed;
    background-color: #B30000;
    width: 100%;
    height: 84px;
    z-index: 1001;
}

.header-link-container
{
    display:block;
}

.header-link
{
    font-size: 25px;
    width: 150px;
}

.header-link:hover
{
    background-color: #480000;
}

.header-image
{
  position:fixed;
  top: 10px;
  left: 10px;
  width: 64px;
  z-index: 1002;
}
</style>