<script setup lang="ts">

</script>

<template>
    <main>
            <div class="container-fluid main-container">
                <div class="container-fluid col-sm-12 col-lg-11 content-container">
                    <!--Banner-->
                    <div class="container-fluid sources-banner">
                        <h1>
                            Sources
                        </h1>
                    </div>
                    <hr>

                    <!--Main content-->
                    <h2>
                        Assets
                    </h2>
                    <ul>
                        <li>
                            Covers of video games, music CDs, print works, and images of characters - from their respective pages on the <a href="https://en.touhouwiki.net/wiki/Touhou_Wiki">Touhou Wiki</a>.
                        </li>
                        <li>
                            Reimu's sprites - ripped from <i>Unfinished Dream of All Living Ghost</i> by <a href="https://www.spriters-resource.com/pc_computer/touhoujuuouenunfinisheddreamofalllivingghost/asset/198501/">Katach314 on The Spriters Resource</a>.
                        </li>
                        <li>
                            Magic circle - ripped from <i>Unconnected Marketeers</i> by me.
                        </li>
                    </ul>
                    <hr>

                    <h2>
                        Information
                    </h2>
                    <ul>
                        <li>
                            <a href="https://en.touhouwiki.net/wiki/Touhou_Wiki">The Touhou Wiki</a> - general information about the Touhou Project.
                        </li>
                        <li>
                            <a href="https://getbootstrap.com/">The Bootstrap webside</a> - documentation about Bootstrap.
                        </li>
                        <li>
                            <a href="https://www.w3schools.com/">W3Schools</a> - help with JavaScript, specifically the hamburger menu and Reimu's animation.
                        </li>
                    </ul>
                    <hr>
                </div>
            </div>
        </main>

        <footer>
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
                            The current page you are on contains a list of sources used in the making of this website.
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

.sources-banner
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

h2
{
    text-align: center;
    font-size: 50px;
}

ul
{
    font-size: 30px;
}

a
{
    color: #B30000;
}

a:hover
{
    color: #480000;
}
</style>