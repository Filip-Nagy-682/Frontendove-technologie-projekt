<script setup lang="ts">

</script>

<template>
    <MainContainer>
        <ContentContainer>
            <div class="container-fluid thanks-containers">
                <div class="container-fluid contact-banner">
                    <h1>
                        Thanks for signing up!
                    </h1>
                    <h2 class="thanks-subtitle">
                        You'll be hearing from me soon!
                    </h2>
                </div>
            </div>
        </ContentContainer>
    </MainContainer>
    <!--main>
        <div class="container-fluid main-container thanks-containers">
            <!--Main content->
            <div class="container-fluid col-sm-12 col-lg-11 content-container thanks-containers">
                <!--Banner->
                <div class="container-fluid contact-banner">
                    <h1>
                        Thanks for signing up!
                    </h1>
                    <h2 class="thanks-subtitle">
                        You'll be hearing from me soon!
                    </h2>
                </div>
            </div>
        </div>
    </main-->
    <Footer />
</template>

<style scoped>
.contact-banner
{
    align-content: center;
    width: 100%;
    height: 250px;
}

h1
{
    font-size: 90px;
    text-align: center;
}

.thanks-subtitle
{
    font-size: 45px;
    font-weight: normal;
    text-align: center;
}

.thanks-containers
{
    height: 709px;
}

.thanks-footer
{
    position: absolute;
    bottom: 0px;
}

.main-container
{
    position: relative;
    width: 100%;
    background-color: #E5E5E5;
    padding: 0px;
    top: 84px;
}

.content-container
{
    background-color: white;
}
</style>