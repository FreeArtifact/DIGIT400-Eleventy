---
layout: island.njk
---

## Experiments:

Here I've got some developmental experiments. As you can see, there's a little JavaScript counter along with a Three.JS scene. These are both inhabiting *islands*. If you'd like to see my **library gallery**, go [here](../gallery/). You can also look at the **automated gallery** [here](../gallery-auto/) (though it looks mostly the same). The zotero visualization can be found [here](../zotero/).

<is-land on:visible>

  <div id="counter" v-scope="{ count: 0 }">
    <p>Count: <span v-text="count"></span></p>
    <button @click="count++">Add one</button>
  </div>

  <template data-island>
    <script type="module">
      import { createApp } from '../js/petite-vue.js'
      createApp().mount('#counter')
    </script>
  </template>

</is-land>

<is-land on:visible>
  <template data-island>
    <div id="scene-container"></div>
    <script type="module" src="../js/island_three.js"></script>
  </template>
</is-land>