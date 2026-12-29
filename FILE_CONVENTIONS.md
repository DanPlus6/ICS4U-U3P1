# File Conventions

## Code

- all code in `src/`
- whether code should be stored by relation (graphics, space, etc) or by responsibility (management, entity def) is TO-BE-DETERMINED

## Assets

### CSS

- all CSS in `assets/styles.css` (or `assets/css/foo.css` if multiple)

### Images

#### Quality

To convert between types (creates copy) (npx if you have npm, but bun is HIGHLY suggested (this was written by David :>))

```bash
bunx -p @remotion/cli ffmpeg -i <filepath>.<oldExt> <filepath>.<newExt>
```

best to worst quality (you can only keep or lose quality when changing between type, never gain, so you can only convert down):

- `.png` is for highly quality (medium/small sprites, textures etc)
- `.svg` is for scalables and icons (UI, HUD etc)
- `.jpg` is for large images (backgrounds)
- `.webp` is for web images, low quality but fast load

#### Organization

##### Sprites

- everything in `assets/img/sprite`
- make subfolders based on parent class names (skip w/ discretion) 
  - format: `assets/img/sprite/⁎⁎⁎<Parent' names>⁎⁎⁎/ObjectName.png`
  - ex: `assets/img/sprite/item/FireExtinguisher.png`
- multi frame sprites add underscore with zero-indexed frame number
  - format: `assets/img/sprite/⁎⁎⁎<Parent' names>⁎⁎⁎/ObjectName_#.png`
  - `assets/img/sprite/food/Steak_0.png`
- going by object name makes things easier as typescript, being a horrible language, can probably get the string of a classname and use that to find sprite path

##### Web Images (e.g tab icon, images in a tutorial/documentation page)

- `assets/img/web`
- make subfolders from there
