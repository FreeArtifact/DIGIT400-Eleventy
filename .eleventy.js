const esbuild = require("esbuild");
const { EleventyHtmlBasePlugin } = require("@11ty/eleventy");

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("_src/_includes/");
  eleventyConfig.addPassthroughCopy("./_src/css/");
  eleventyConfig.addPassthroughCopy("./_src/img/");
  eleventyConfig.addPassthroughCopy("./_src/main.js/");
  eleventyConfig.addPassthroughCopy("./_src/script-zot.js/");
  eleventyConfig.addPassthroughCopy("./_src/fonts/");
  eleventyConfig.addPassthroughCopy({
    "node_modules/@11ty/is-land/is-land.js": "js/is-land.js",
    "node_modules/petite-vue/dist/petite-vue.es.js": "js/petite-vue.js",
  });

  // Bundle Three.js before every 11ty build
  eleventyConfig.on("eleventy.before", async () => {
    await esbuild.build({
      entryPoints: ["_src/island_three.js"],
      bundle: true,
      minify: true,
      format: "esm",
      outdir: "_site/js",
      sourcemap: true,
    });
  });

  // Re-run the build when the scene file changes during npm run start
  eleventyConfig.addWatchTarget("./_src/island_three.js");
  // necessary to automatically prepend the prefix to internal links
  eleventyConfig.addPlugin(EleventyHtmlBasePlugin);

  return {
    dir: {
      input: "_src",
      output: "_site",
    },
    // prefix used by GitHub Pages, usually your project name
    pathPrefix: "/DIGIT400-Eleventy/",
  };
};
