<script setup lang="ts">

</script>

<template>
    <main>
            <div class="container-fluid main-container thanks-containers">
                <!--Main content-->
                <div class="container-fluid col-sm-12 col-lg-11 content-container thanks-containers">
                    <!--Banner-->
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
        </main>

        <footer class="thanks-footer">
            <!--Information about the current page-->
            <div class="container-fluid text-center">
                <div class="row justify-content-center">
                    <div class="col-sm-12 col-lg-2 py-3">
                        <p>
                            This website was made as the final project for my web languages class.
                        </p>
                    </div>
                    <div class="col-sm-12 col-lg-2 py-3">
                        <p>
                            The current page you are on contains a "thank you" for signing up a newsletter.
                        </p>
                    </div>
                    <div class="col-sm-12 col-lg-2 py-3">
                        <p>
                            It was made with a combination of HTML, CSS, JavaScript, and the Bootstrap framework.
                        </p>
                    </div>
                </div>
            </div>

            <!--Copyright-->
            <p class="copyright">
                © Filip Nagy 2025
            </p>
        </footer>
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

.contact-heading, .form-heading
{
    text-align: center;
    font-size: 30px;
    margin-bottom: 0px;
}

.contact-info
{
    text-align: center;
    font-size: 30px;
    margin-bottom: 75px;
}

.table-header
{
    text-align: center;
    font-size: 30px;
}

table
{
    text-align: center;
    font-size: 25px;
}

h2
{
    font-size: 45px;
    font-weight: bold;
    text-align: center;
}

form
{
    height: 45rem;
}

.form-label
{
    font-size: 40px;
}

#name, #mail, #note
{
    font-size: 20px;
    resize: none;
}

#check
{
    width: 25px;
    height: 25px;
}

.form-check-label
{
    margin-left: 10px;
    font-size: 25px;
}

.form-button
{
    background-color: #B30000;
    font-size: 25px;
}

.form-button:hover
{
    background-color: #480000;
    color: white;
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

/*Custom font*/
@font-face {
    font-family: "THBiolinum";
    src: url("../font/THBiolinum.ttf");
}

body
{
    font-family: "THBiolinum";
}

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

.header-toggle
{
    border-width: 0px;
    background-color: transparent;
    position: fixed;
    top: 10px;
    right: 10px;
    z-index: 1002;
}

.toggle-image
{
    width: 64px;
}

@media only screen and (min-width:992px)
{
    .header-toggle
    {
        display: none;
    }
}

@media only screen and (max-width:992px)
{
    .header-link-container
    {
        display: none;
    }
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

footer
{
    background-color: #B30000;
    font-size: 20px;
    position: relative;
    width: 100%;
    bottom: 0%;
    margin-top: 84px;
}

.copyright
{
    text-align: center;
    font-size: 35px;
    margin-bottom: 0px;
}

hr
{
    margin-top: 25px;
    margin-bottom: 75px;
}
</style>