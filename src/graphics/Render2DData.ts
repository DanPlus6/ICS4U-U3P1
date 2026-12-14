import type { Sprite } from "./Sprite.js";

/**
 * Stores the information required to render a 2D object.
 */
export class Render2DData {
        public screenX: number;
        public screenY: number;
        public zIndex: number;
        public sprite: Sprite;

        /**
         * Creates rendering data for a 2D object.
         * @param screenX the horrizontal screen coordinate
         * @param screenY the vertical screen coordinate
         * @param zIndex the rendering priority
         * @param sprite the image used to render the object
         */
        constructor(screenX: number, screenY: number, zIndex: number, sprite: Sprite) {
                this.screenX = screenX;
                this.screenY = screenY;
                this.zIndex = zIndex;
                this.sprite = sprite;
        }
}