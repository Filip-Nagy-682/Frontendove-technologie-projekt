import { ref, computed } from 'vue';
import { defineStore } from 'pinia';

export const useStore = defineStore('store', () =>
{
    const isDark = ref(false);

    function toggleDarkMode()
    {
        isDark.value = !isDark.value;
    }

    const setDarkStyle = computed(() => isDark.value ? "-dark" : "");

    return { toggleDarkMode, setDarkStyle }
})