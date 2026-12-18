---
title: Gallery
layout: island.njk
---
## Photos I've pinned on Pinterest:

<is-land on:visible>

<div id="gallery" v-scope="{ active: 'all' }">
  <div class="filters">
    <button @click="active = 'all'" :class="{ on: active === 'all' }" :aria-pressed="active === 'all'">All</button>
    <button @click="active = 'art'" :class="{ on: active === 'art' }" :aria-pressed="active === 'art'">Character Art</button>
    <button @click="active = 'funny'" :class="{ on: active === 'funny' }" :aria-pressed="active === 'funny'">Funny</button>
    <button @click="active = 'mushrooms'" :class="{ on: active === 'mushrooms' }" :aria-pressed="active === 'mushrooms'">Mushrooms</button>
  </div>
  <section class="topic" v-show="active === 'all' || active === 'art'">
    <h3>Character Art</h3>
    <div class="image--container">
    <img src="../img/art/char1.png" alt="Artwork of a frog on their hind legs wearing a brown coat and a polka dot tie. The frog is holding a cup of coffee.">
    <img src="../img/art/char2.png" alt="An artpiece of a bald man whose face is half covered by a long mask.">
    </div>
  </section>
  <section class="topic" v-show="active === 'all' || active === 'funny'">
    <h3>Funny</h3>
    <div class="image--container">
    <img src="../img/funny/frog.jpg" alt="A grainy image of a rotund frog with its mouth open and tongue out.">
    <img src="../img/funny/wearit.jpg" alt="A very simplistic drawn face wearing a strange hanging bright blue hat. Below, it says 'I like it so I wear it.'">
    </div>
  </section>
  <section class="topic" v-show="active === 'all' || active === 'mushrooms'">
    <h3>Mushrooms</h3>
    <div class="image--container">
    <img src="../img/mushrooms/mush1.png" alt="A drawing of two mushrooms, one big one small. The small one is pointing up at the big mushroom's mustache.">
    <img src="../img/mushrooms/mush2.png" alt="A detailed artwork of a humanoid mushroom crouching on a stone.">
    </div>
  </section>
</div>

  <template data-island>
    <script type="module">
      import { createApp } from '../js/petite-vue.js'
      createApp().mount('#gallery')
    </script>
  </template>

</is-land>