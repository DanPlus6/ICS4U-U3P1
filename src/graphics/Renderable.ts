import type { Sprite } from "./Sprite.js";

/** Defines the information required to render an object. */
export interface Renderable {
        /** get render-layer x coordinate */
        get rx(): number;
        /** get render-layer y coordinate */
        get ry(): number;
        /** get render-layer/sprite width */
        get rw(): number;
        /** get render-layer/sprite height */
        get rh(): number;
        /** get render-layer/sprite rotation angle in **degrees** */
        get rt(): number;
        /** get render priority (similar to CSS z-index) */
        get zIdx(): number;
        /** get the visibility of the entity. */
        get visibility(): boolean;

        get sprite(): Sprite;

        /**
         * # TODO:
         * A: keep render a method
         * - each obj can provide custom instructions for rendering
         * - violate responsibility
         * 
         * B: RenderManager renders but fetches data
         * - how to handle custom instructions?
         * - figure out what data to expose
         */
        render(): void;
}
