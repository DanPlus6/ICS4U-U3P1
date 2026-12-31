# File Conventions

## Code

- all code in `src/`
- whether code should be stored by relation (graphics, space, etc) or by responsibility (management, entity def) is TO-BE-DETERMINED

## Assets

### Web Assets

#### CSS

- all CSS in `assets/web/styles.css` (or `assets/web/css/foo.css` if multiple)

#### Images

- all web (non game) images in `assets/web/img/`

### Game Assets

- everything in `assets/game`
- game assets are currently organized by dependent object as this is a small game that's yet to encounter shared/duplicate assets
- this means audio and images could both be inside of a 

#### Images

##### Quality

To convert between types (creates copy) (npx if you have npm, but bun is HIGHLY suggested (this was written by David :>))

```bash
bunx -p @remotion/cli ffmpeg -i <filepath>.<oldExt> <filepath>.<newExt>
```

best to worst quality (you can only keep or lose quality when changing between type, never gain, so you can only convert down):

- `.png` is for highly quality (medium/small sprites, textures etc)
- `.svg` is for scalables and icons (UI, HUD etc)
- `.jpg` is for large images (backgrounds)
- `.webp` is for web images, low quality but fast load

##### Organization

- make subfolders based on parent class names (skip w/ discretion) 
  - format: `assets/game/⁎⁎⁎<Parent names>⁎⁎⁎/<object name>/<asset variable name>.png`
  - ex: `assets/game/Entity/Item/FireExtinguisher.png`
  - ex: `assets/game/Entity/Food/Steak/cookSprite_3.png`
- going by object name makes things easier as typescript, being a horrible language, can probably get the string of a classname and use that to find sprite path
