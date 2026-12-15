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
        
        get sprite(): Sprite;
}
