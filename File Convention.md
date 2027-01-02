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

#### Organization

- everything goes in `assets/game`
- game assets are currently organized by dependent object as this is a small game that's yet to encounter shared/duplicate assets

- make subfolders based on parent class names (skip w/ discretion)
  - format: `assets/game/⁎⁎⁎<Parent names>⁎⁎⁎/<object name>/<asset variable name>.png`
  - ex: `assets/game/Entity/Item/FireExtinguisher.png`
  - ex: `assets/game/Entity/Food/Steak/cookSprite_3.png`
- going by object name makes things easier as typescript, being a horrible language, can probably get the string of a classname and use that to find sprite path

#### Image

(for more detailed info, see [MDN docs on Image](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types))

To convert between image types (creates copy)

```bash
bunx -p @remotion/cli ffmpeg -i <filepath>.<oldExt> <filepath>.<newExt>
```

hi->lo quality (convert to higher format is lossy):

- `.png` high quality; for all sprites, can be animated
- `.svg` vect img format; for scalables like UI
- `.webp` low quality; for large elems like backgrounds
