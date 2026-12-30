import type { GameElement } from "../core/GameElement.js";
import type { Sprite } from "./Sprite.js";

/** contract for neccesary data and methods exposed for a renderable game element */
export interface Renderable extends GameElement {
        /** view-layer x coordinate */
        get rx(): number;
        /** view-layer y coordinate */
        get ry(): number;

        /** view-layer width */
        get rw(): number;
        /** view-layer height */
        get rh(): number;
        /** view-layer/sprite rotation angle in **degrees** */
        get rt(): number;

        /** view-layer color RGBA red value (0-255) */
        get rcR(): number;
        /** view-layer color RGBA green value (0-255) */
        get rcG(): number;
        /** view-layer color RGBA blue value (0-255) */
        get rcB(): number;
        /** view-layer RGBA alpha/opacity value (0.0-1.0) */
        get rcA(): number;
        
        /** render priority (similar to CSS z-index) */
        get rzIdx(): number;

        /**
         * entrypoint method called by `RenderManager` to render the Renderable game element
         * onto view-layer  
         */
        render(ctx: CanvasRenderingContext2D): void;
}
