// Looks up images in src/assets by file name (without extension).
//   asset("hero")  -> url of src/assets/hero.png (or .jpg/.webp...)
//   asset("nope")  -> undefined  (the page then shows its built-in illustration)
const files = import.meta.glob("../../assets/*.{png,jpg,jpeg,webp,svg}", {
  eager: true,
  query: "?url",
  import: "default",
});

const byName = {};
for (const [path, url] of Object.entries(files)) {
  byName[path.split("/").pop().replace(/\.[^.]+$/, "")] = url;
}

export const asset = (name) => byName[name];
