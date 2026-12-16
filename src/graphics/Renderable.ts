import type { Sprite } from "./Sprite.js";

/** contract for neccesary data and methods exposed for a renderable game element */
export interface Renderable {
        /** render-layer x coordinate */
        get rx(): number;
        /** render-layer y coordinate */
        get ry(): number;

        /** render-layer width */
        get rw(): number;
        /** render-layer height */
        get rh(): number;
        /** render-layer/sprite rotation angle in **degrees** */
        get rt(): number;

        /** render-layer color RGBA red value (0-255) */
        get rcR(): number;
        /** render-layer color RGBA green value (0-255) */
        get rcG(): number;
        /** render-layer color RGBA blue value (0-255) */
        get rcB(): number;
        /** render-layer RGBA alpha/opacity value (0.0-1.0) */
        get rcA(): number;
        
        /** render priority (similar to CSS z-index) */
        get rzIdx(): number;

        /**
         * entrypoint method called by `RenderManager` to render the Renderable game element
         * onto view-layer  
         */
        render(ctx: CanvasRenderingContext2D): void;
}
