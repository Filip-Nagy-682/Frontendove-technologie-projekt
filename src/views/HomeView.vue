<script setup lang="ts">
  import { ref, onMounted } from 'vue';
  
  const circle = ref();
  const reimu = ref();

  onMounted(() =>
  {
    setInterval(animateReimu, 17);
  })

  const frame = ref(0);
  const angle = ref(0);
  const RAD = Math.PI / 180;
  const MOD = 480 * RAD;

  function animateReimu()
  {
    const angX = Math.sin(((angle.value / 2) % MOD) / (8 / 3)) * 50;
    const angY = Math.sin(((angle.value / 2) % MOD) / (4 / 3)) * 50;
    const angZ = frame.value;

    const tranX = "rotateX(" + String(angX) + "deg)";
    const tranY = "rotateY(" + String(angY) + "deg)";
    const tranZ = "rotateZ(" + String(angZ) + "deg)";

    circle.value.style.transform = tranX + " " + tranY + " " + tranZ;

    const animOffset = Math.floor(frame.value / 6) % 8;

    reimu.value.src = "/src/assets/img/home/reimu/" + String(animOffset) + ".png";

    angle.value += RAD;
    frame.value++;
  }
</script>

<template>
  <main>
            <div class="container-fluid main-container">
                <!--Banner-->
                <div class="container-fluid home-banner">
                    <h1>Touhou Project</h1>
                </div>
                <!--Main content-->
                <div class="container-fluid col-sm-12 col-lg-11 content-container">
                    <!--Paragraphs-->
                    <h2 class="home-paragraph-heading">
                            What is Touhou?
                    </h2>
                    <div class="row">
                        <div class="col-lg-12 col-xl-8">
                            <p class="home-paragraph-text">
                                The Touhou Project is a series of shoot 'em up video games published by Team Shanghai Alice. Its sole member, Jun'ya "ZUN" Ōta, has been continuously making games for it since 1996.
                                Unlike in traditional bullet hell games, which prioritize gameplay, Touhou focuses on the aesthetic side. The bullets (called danmaku) are arranged in complex, colorful patterns which are both beautiful and deadly.<br>
                                The story of Touhou is set in Gensokyo, a wonderland cut off from the outside world. Here, <i>Yokai</i>, Japan's mythological creatures, live alongside humans in harmony.
                                Every once in a while, an "<em>incident</em>" occurs in Gensokyo. Incidents are unusual events which affect all of Gensokyo in a drastic way. It's up to the player to guide the protagonists (usually Reimu Hakurei and Marisa Kirisame) to resolve these incidents and return peace to Gensokyo.
                            </p>
                        </div>
                        <div class="col-lg-12 col-xl-4">
                            <img src="../assets/img/home/1.png" alt="" class="home-paragraph-image">
                        </div>
                    </div>
                    <hr>
                    <h2 class="home-paragraph-heading">
                            The PC-98 era
                    </h2>
                    <div class="row flex-wrap-reverse">
                        <div class="col-lg-12 col-xl-4">
                            <img src="../assets/img/home/2.png" alt="" class="home-paragraph-image">
                        </div>
                        <div class="col-lg-12 col-xl-8">
                            <p class="home-paragraph-text">
                                The first five Touhou games (from Highly Responsive to Prayers to Mystic Square) were made for the NEC PC-9801 computers by ZUN under the name ZUN Soft, with help from Amusement Makers, a small group of students at the university ZUN attended.
                                Being the earliest entries in the series, they are more simplistic and are missing a lot of features compared to the modern games.<br>
                                The story isn't as developed as in the Windows era, a text file bundled with Highly Responsive to Prayers states that it isn't even canon to the other PC-98 games.<br>
                                What little story the other four games had was rendered null when the series made the jump to Windows.
                            </p>
                        </div>
                    </div>
                    <hr>
                    <h2 class="home-paragraph-heading">
                            The Windows era
                    </h2>
                    <div class="row">
                        <div class="col-lg-12 col-xl-8">
                            <p class="home-paragraph-text">
                                After going on a four-year break, ZUN released the first Windows game, Emobiment of Scarlet Devil, in 2002.
                                This represented a drastic increase in quality for the series. Since he was no longer bound to 16-bit graphics and slower computers, ZUN could make the patterns more complex and colorful than ever.<br>
                                One of the most important additions the Windows era brought was the introduction of <em>Spell Cards</em>, named patterns accompanied by a background change. These easily bacame one of the most iconic aspects of Touhou, being the pinnacle of bullet hell design and showing off the character's fighting style.<br>
                                The switch to Windows also acted as a reboot for the series. The story was rebuilt from the ground up, intorducing completely new characters, locations, concepts, and more. And while some things from the PC-98 games returned, they were drastically changed.
                            </p>
                        </div>
                        <div class="col-lg-12 col-xl-4">
                            <img src="../assets/img/home/3.png" alt="" class="home-paragraph-image">
                        </div>
                    </div>
                    <hr>
                    <h2 class="home-paragraph-heading">
                            Spinoff games
                    </h2>
                    <div class="row flex-wrap-reverse">
                        <div class="col-lg-12 col-xl-5">
                            <img src="../assets/img/home/4.png" alt="" class="home-paragraph-image">
                        </div>
                        <div class="col-lg-12 col-xl-7">
                            <p class="home-paragraph-text">
                                Despite being primarily a bullet hell series, Touhou is no stranger to spinoffs. While the mainline games are numbered with whole numbers, spinoff games are numbered with a fracional one. For example, <i>Hopeless Masquerade</i> is Touhou 13.5.<br>
                                The most famous spinoffs are the fighting games, developed by Twilight Frontier. These deviate slightly from traditional fighters, as the characters can still shoot bullets at each other, although they are weaker.<br>
                                Another subgenre worth mentioning are the camera games, where the main objective is clearing danmaku by taking photos of the attacks.
                            </p>
                        </div>
                    </div>
                    <hr>
                    <h2 class="home-paragraph-heading">
                            Other media
                    </h2>
                    <div class="row">
                        <div class="col-lg-12 col-xl-8">
                            <p class="home-paragraph-text">
                                In addition to the games, ZUN has also created music CDs and print works.<br>
                                The most noteworthy collection of music CDs is <i>ZUN's Music Collection</i>, which tells the story of Maribel Hearn and Renko Usami, two university students from the near future. It contains original tracks along side music taken from the games.
                                Another collection of music CDs is <i>Akyuu's Untouched Score</i>, whose five volumes contain slightly enhanced soundtracks from the PC-98 games and some unused tracks.<br>
                                Touhou has also recieved a large number of print works, such as art books, comics, and magazines. These usually tell self-contained stories which are rarely mentioned in the games, or are supplemental material for fans to enjoy.
                            </p>
                        </div>
                        <div class="col-lg-12 col-xl-4">
                            <img src="../assets/img/home/5.png" alt="" class="home-paragraph-image">
                        </div>
                    </div>
                    <hr>
                    <!--Carousels-->
                    <div class="row">
                        <div class="col-lg-12 col-xl-4">
                            <div class="card text-center my-5">
                                <div class="card-header">
                                    <h2>Games</h2>
                                </div>
                                <div id ="home-carousel-games" class="carousel carousel-dark slide">
                                    <div class="carousel-inner">
                                        <div class="carousel-item active">
                                            <h4>Touhou 1</h4>
                                            <h3>東方靈異伝 ~ Highly Responsive to Prayers</h3>
                                            <img src="https://en.touhouwiki.net/images/9/97/Th01cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 2</h4>
                                            <h3>東方封魔録 ~ Story of Easter Wonderland</h3>
                                            <img src="https://en.touhouwiki.net/images/8/8c/Th02cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 3</h4>
                                            <h3>東方夢時空 ~ Phantasmagoria of Dim.Dream</h3>
                                            <img src="https://en.touhouwiki.net/images/1/15/Th03cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 4</h4>
                                            <h3>東方幻想郷 ~ Lotus Land Story</h3>
                                            <img src="https://en.touhouwiki.net/images/3/35/Th04cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 5</h4>
                                            <h3>東方怪綺談 ~ Mystic Square</h3>
                                            <img src="https://en.touhouwiki.net/images/5/56/Th05cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 6</h4>
                                            <h3>東方紅魔郷 ~ Embodiment of Scarlet Devil</h3>
                                            <img src="https://en.touhouwiki.net/images/8/8b/Th06cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 7</h4>
                                            <h3>東方妖々夢 ~ Perfect Cherry Blossom</h3>
                                            <img src="https://en.touhouwiki.net/images/5/52/Th07cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 7.5</h4>
                                            <h3>東方萃夢想 ~ Immaterial and Missing Power</h3>
                                            <img src="https://en.touhouwiki.net/images/8/88/Th075Cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 8</h4>
                                            <h3>東方永夜抄 ~ Imperishable Night</h3>
                                            <img src="https://en.touhouwiki.net/images/5/59/Th08cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 9</h4>
                                            <h3>東方花映塚 ~ Phantasmagoria of Flower view</h3>
                                            <img src="https://en.touhouwiki.net/images/2/25/Th09cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 9.5</h4>
                                            <h3>東方文花帖 ~ Shoot the Bullet</h3>
                                            <img src="https://en.touhouwiki.net/images/0/09/Th095cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 10</h4>
                                            <h3>東方風神録 ~ Mountain of Faith</h3>
                                            <img src="https://en.touhouwiki.net/images/6/6b/Th10cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 10.5</h4>
                                            <h3>東方緋想天 ~ Scarlet Weather Rhapsody</h3>
                                            <img src="https://en.touhouwiki.net/images/e/e1/Th105.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 11</h4>
                                            <h3>東方地霊殿 ~ Subterranean Animism</h3>
                                            <img src="https://en.touhouwiki.net/images/7/75/Th11_Cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 12</h4>
                                            <h3>東方星蓮船 ~ Undefined Fantastic Object</h3>
                                            <img src="https://en.touhouwiki.net/images/a/ae/Th12cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 12.3</h4>
                                            <h3>Touhou Hisoutensoku</h3>
                                            <img src="https://en.touhouwiki.net/images/7/72/Th123.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 12.5</h4>
                                            <h3>Double Spoiler ~ 東方文花帖</h3>
                                            <img src="https://en.touhouwiki.net/images/3/3b/Th125cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 12.8</h4>
                                            <h3>東方三月精 ~ Great Fairy Wars</h3>
                                            <img src="https://en.touhouwiki.net/images/2/23/Th128cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 13</h4>
                                            <h3>東方神霊廟 ~ Ten Desires</h3>
                                            <img src="https://en.touhouwiki.net/images/6/66/Th13cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 13.5</h4>
                                            <h3>東方心綺楼 ~ Hopeless Masquerade</h3>
                                            <img src="https://en.touhouwiki.net/images/d/de/Th135_cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 14</h4>
                                            <h3>東方輝針城 ~ Double Dealing Character</h3>
                                            <img src="https://en.touhouwiki.net/images/d/d7/Th14cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 14.3</h4>
                                            <h3>弾幕アマノジャク ~ Impossible Spell Card</h3>
                                            <img src="https://en.touhouwiki.net/images/3/37/Th143cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 14.5</h4>
                                            <h3>東方深秘録 ~ Urban Legend in Limbo</h3>
                                            <img src="https://en.touhouwiki.net/images/f/f8/Th145front.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 15</h4>
                                            <h3>東方紺珠伝 ~ Legacy of Lunatic Kingdom</h3>
                                            <img src="https://en.touhouwiki.net/images/d/d7/Th15front.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 15.5</h4>
                                            <h3>東方憑依華 ~ Antinomy of Common Flowers</h3>
                                            <img src="https://en.touhouwiki.net/images/f/f9/TH155front.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 16</h4>
                                            <h3>東方天空璋 ~ Hidden Star in Four Seasons</h3>
                                            <img src="https://en.touhouwiki.net/images/5/5e/Th16front.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 16.5</h4>
                                            <h3>秘封ナイトメアダイアリー ~ Violet Detector</h3>
                                            <img src="https://en.touhouwiki.net/images/7/76/Th165cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 17</h4>
                                            <h3>東方鬼形獣 ~ Wily Beast and Weakest Creature</h3>
                                            <img src="https://en.touhouwiki.net/images/9/90/Th17cover.png" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 17.5</h4>
                                            <h3>東方剛欲異聞 ~ Sunken Fossil World</h3>
                                            <img src="https://en.touhouwiki.net/images/f/fa/Th175_cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 18</h4>
                                            <h3>東方虹龍洞 ~ Unconnected Marketeers</h3>
                                            <img src="https://en.touhouwiki.net/images/2/2e/Th18cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 18.5</h4>
                                            <h3>バレットフィリア達の闇市場 ~ 100th Black Market</h3>
                                            <img src="https://en.touhouwiki.net/images/c/ce/Th185cover.png" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 19</h4>
                                            <h3>東方獣王園 ~ Unfinished Dream of All Living Ghost</h3>
                                            <img src="https://en.touhouwiki.net/images/f/f3/Th19cover.png" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h4>Touhou 20</h4>
                                            <h3>東方錦上京 ~ Fossilized Wonders</h3>
                                            <img src="https://en.touhouwiki.net/images/0/02/Th20cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                    </div>
                                    <button class="carousel-control-prev" type="button" data-bs-target="#home-carousel-games" data-bs-slide="prev">
                                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                                        <span class="visually-hidden">Previous</span>
                                    </button>
                                    <button class="carousel-control-next" type="button" data-bs-target="#home-carousel-games" data-bs-slide="next">
                                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                                        <span class="visually-hidden">Next</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-12 col-xl-4">
                            <div class="card text-center my-5">
                                <div class="card-header">
                                    <h2>Music CDs</h2>
                                </div>
                                <div id ="home-carousel-music" class="carousel slide">
                                    <div class="carousel-inner">
                                        <div class="carousel-item active">
                                            <h3>蓬莱人形 ~ Dolls in Pseudo Paradise</h3>
                                            <img src="https://en.touhouwiki.net/images/f/ff/ZCDS-0001.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>蓮台野夜行 ~ Ghostly Field Club</h3>
                                            <img src="https://en.touhouwiki.net/images/9/96/ZCDS-0002.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>夢違科学世紀 ~ Changeability of Strange Dream</h3>
                                            <img src="https://en.touhouwiki.net/images/7/78/ZCDS-0003.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>卯酉東海道 ~ Retrospective 53 minutes</h3>
                                            <img src="https://en.touhouwiki.net/images/b/b3/ZCDS-0004.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>大空魔術 ~ Magical Astronomy</h3>
                                            <img src="https://en.touhouwiki.net/images/2/25/ZCDS-0007.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>Unknown Flower, Mesmerizing Journey</h3>
                                            <img src="https://en.touhouwiki.net/images/a/a6/ZCDS-0012.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>鳥船遺跡 ~ Trojan Green Asteroid</h3>
                                            <img src="https://en.touhouwiki.net/images/5/5f/ZCDS-0013.png" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>伊弉諾物質 ~ Neo-traditionalism of Japan</h3>
                                            <img src="https://en.touhouwiki.net/images/f/fa/ZCDS-0014.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>燕石博物誌 ~ Dr. Latency's Freak Report</h3>
                                            <img src="https://en.touhouwiki.net/images/6/6b/ZCDS-0015.png" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>旧約酒場 ~ Dateless Bar "Old Adam"</h3>
                                            <img src="https://en.touhouwiki.net/images/5/55/ZCDS-0016.png" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>Rainbow-Colored Septentrion</h3>
                                            <img src="https://en.touhouwiki.net/images/6/67/ZCDS-0017.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>七夕坂夢幻能 ~ Taboo Japan Disentanglement</h3>
                                            <img src="https://en.touhouwiki.net/images/e/e5/TJD.png" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>幺樂団の歴史1 ~ Akyuu's Untouched Score vol.1</h3>
                                            <img src="https://en.touhouwiki.net/images/3/3a/ZCDS-0005~6.jpeg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>幺樂団の歴史2 ~ Akyuu's Untouched Score vol.2</h3>
                                            <img src="https://en.touhouwiki.net/images/3/3d/ZCDS-0008.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>幺樂団の歴史3 ~ Akyuu's Untouched Score vol.3</h3>
                                            <img src="https://en.touhouwiki.net/images/7/7e/ZCDS-0009.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>幺樂団の歴史4 ~ Akyuu's Untouched Score vol.4</h3>
                                            <img src="https://en.touhouwiki.net/images/9/9a/ZCDS-0010.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>幺樂団の歴史5 ~ Akyuu's Untouched Score vol.5</h3>
                                            <img src="https://en.touhouwiki.net/images/6/63/ZCDS-0011.jpg" alt="" class="home-carousel-image">
                                        </div>
                                    </div>
                                    <button class="carousel-control-prev" type="button" data-bs-target="#home-carousel-music" data-bs-slide="prev">
                                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                                        <span class="visually-hidden">Previous</span>
                                    </button>
                                    <button class="carousel-control-next" type="button" data-bs-target="#home-carousel-music" data-bs-slide="next">
                                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                                        <span class="visually-hidden">Next</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-12 col-xl-4">
                            <div class="card text-center my-5">
                                <div class="card-header">
                                    <h2>Print works</h2>
                                </div>
                                <div id ="home-carousel-literature" class="carousel carousel-dark slide">
                                    <div class="carousel-inner">
                                        <div class="carousel-item active">
                                            <h3>東方儚月抄 ~ Silent Sinner in Blue</h3>
                                            <img src="https://en.touhouwiki.net/images/8/83/Ssib1_cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>東方儚月抄 ~ Cage in Lunatic Runagate</h3>
                                            <img src="https://en.touhouwiki.net/images/3/36/Cilr_cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>東方儚月抄 ~ Inaba of the Moon and Inaba of the Earth</h3>
                                            <img src="https://en.touhouwiki.net/images/7/77/Tni%26cni_cover1b.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>東方文花帖 ~ Bohemian Archive in Japanese Red</h3>
                                            <img src="https://en.touhouwiki.net/images/c/ca/BAiJRcover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>東方文花帖 ~ Alternative Facts in Easter Utopia</h3>
                                            <img src="https://en.touhouwiki.net/images/f/f0/AFiEUcover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>Foul Detective Satori</h3>
                                            <img src="https://en.touhouwiki.net/images/5/59/FDS_vol1_cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>東方幻存神籤 ~ Whispered Oracle of Hakurei Shrine</h3>
                                            <img src="https://en.touhouwiki.net/images/1/1f/WOoHScover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>東方求聞史紀 ~ Perfect Memento in Strict Sense</h3>
                                            <img src="https://en.touhouwiki.net/images/9/98/ThGSCover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>東方求聞史紀 ~ Symposium of Post-mysticism</h3>
                                            <img src="https://en.touhouwiki.net/images/5/5f/ThGKCover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>東方茨歌仙 ~ Wild and Horned Hermit</h3>
                                            <img src="https://en.touhouwiki.net/images/0/08/WaHH10.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>東方香霖堂 ~ Curiosities of Lotus Asia</h3>
                                            <img src="https://en.touhouwiki.net/images/5/56/Cola_cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>東方三月精 ~ Eastern and little Nature Deity</h3>
                                            <img src="https://en.touhouwiki.net/images/b/b5/Eastern_and_Little_Nature_Deity.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>東方三月精 ~ Strange and Bright Nature Deity</h3>
                                            <img src="https://en.touhouwiki.net/images/9/94/Strange_and_Bright_Nature_Deity.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>東方三月精 ~ Oriental Sacred Place</h3>
                                            <img src="https://en.touhouwiki.net/images/5/52/Osp1_cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>東方三月精 ~ Visionary Fairies in Shrine</h3>
                                            <img src="https://en.touhouwiki.net/images/6/6c/C7100031628161.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>東方酔蝶華 ~ Lotus Eaters</h3>
                                            <img src="https://en.touhouwiki.net/images/0/03/Touhou_Suichouka_-Promo.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>東方鈴奈庵 ~ Forbidden Scrollery</h3>
                                            <img src="https://en.touhouwiki.net/images/1/15/FS01.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>The Grimoire of Marisa</h3>
                                            <img src="https://en.touhouwiki.net/images/1/14/GoM_Cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>The Grimoire of Usami</h3>
                                            <img src="https://en.touhouwiki.net/images/f/ff/GoU_cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>東方外來韋編 ~ Strange Creators of Outer World</h3>
                                            <img src="https://en.touhouwiki.net/images/f/fb/ThGI1cover.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>Who's Who of Humans and Youkai - Dusk Edition</h3>
                                            <img src="https://en.touhouwiki.net/images/1/1b/ThNinyouYomiyami.jpg" alt="" class="home-carousel-image">
                                        </div>
                                        <div class="carousel-item">
                                            <h3>Who's Who of Humans and Youkai - Everlasting Edition</h3>
                                            <img src="https://en.touhouwiki.net/images/a/a7/ThNinyouTokoyo.jpg" alt="" class="home-carousel-image">
                                        </div>
                                    </div>
                                    <button class="carousel-control-prev" type="button" data-bs-target="#home-carousel-literature" data-bs-slide="prev">
                                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                                        <span class="visually-hidden">Previous</span>
                                    </button>
                                    <button class="carousel-control-next" type="button" data-bs-target="#home-carousel-literature" data-bs-slide="next">
                                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                                        <span class="visually-hidden">Next</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <hr>

                    <div class="row justify-content-center align-content-start reimu-container">
                        <img src="../assets/img/home/reimu/0.png" alt="" class="reimu" id="reimu" ref="reimu">
                        <img src="../assets/img/home/reimu/circle.png" alt="" class="reimu-circle" id="reimu-circle" ref="circle">
                    </div>
                    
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
                            The current page you are on roughly explains what the Touhou Project is.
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

.home-paragraph-heading
{
  font-size: 50px;
  text-align: center;
}

.home-paragraph-text
{
  font-size: 30px;
  text-align: justify;
}

.home-paragraph-image
{
  width: 100%;
}

.home-carousel-image
{
  width: 100%;
}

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