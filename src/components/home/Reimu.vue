<script setup lang="ts">
    import { ref, onMounted, onUnmounted } from 'vue';
    
    const circle = ref();
    const interval = ref();
    const reimu = ref();

    const frame = ref(0);
    const angle = ref(0);
    const assetBase = import.meta.env.BASE_URL;
    const RAD: number = Math.PI / 180;
    const MOD: number = 480 * RAD;

    onMounted(() =>
    {
        interval.value = setInterval(animateReimu, 17);
    })

    onUnmounted(() =>
    {
        clearInterval(interval.value);
    })
    
    function animateReimu()
    {
        const tempAng = ((angle.value / 2) % MOD);
        
        const angX = Math.sin(tempAng / (8 / 3)) * 50;
        const angY = Math.sin(tempAng / (4 / 3)) * 50;
        const angZ = frame.value;

        const tranX = "rotateX(" + String(angX) + "deg)";
        const tranY = "rotateY(" + String(angY) + "deg)";
        const tranZ = "rotateZ(" + String(angZ) + "deg)";

        circle.value.style.transform = tranX + " " + tranY + " " + tranZ;

        const animOffset = Math.floor(frame.value / 6) % 8;

        reimu.value.src = `${assetBase}assets/img/home/reimu/${String(animOffset)}.png`;

        angle.value += RAD;
        frame.value++;
    }
</script>

<template>
    <div class="row justify-content-center align-content-start reimu-container">
        <img :src="`${assetBase}assets/img/home/reimu/0.png`" alt="" class="reimu" id="reimu" ref="reimu">
        <img :src="`${assetBase}assets/img/home/reimu/circle.png`" alt="" class="reimu-circle" id="reimu-circle" ref="circle">
    </div>
</template>

<style scoped>
.reimu-container
{
  justify-self: center;
  height: 587px;
  width: 512px;
}

.reimu
{
  position: relative;
  width: 188px;
  height: 202px;
  padding: 0px;
  margin-bottom: -202px;
  top: 145px;
  z-index: 1;
}

.reimu-circle
{
  height: 512px;
  width: 512px;
  padding: 0px;
  z-index: 0;
}
</style>