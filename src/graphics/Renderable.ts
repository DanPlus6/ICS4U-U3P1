import type { GameElement } from "../core/GameElement.js";
import type { Sprite } from "./Sprite.js";

/** contract for neccesary data and methods exposed for a renderable game element */
export interface Renderable extends GameElement {
        /** rendered element x coordinate */
        get rx(): number;
        /** rendered element y coordinate */
        get ry(): number;

        /** rendered element width */
        get rw(): number;
        /** rendered element height */
        get rh(): number;
        /** rendered element/sprite rotation angle in **degrees** */
        get rRot(): number;

        /** rendered element color RGBA red value (0-255) */
        get rcR(): number;
        /** rendered element color RGBA green value (0-255) */
        get rcG(): number;
        /** rendered element color RGBA blue value (0-255) */
        get rcB(): number;
        /** rendered element RGBA alpha/opacity value (0.0-1.0) */
        get rcA(): number;
        
        /** render priority (similar to CSS z-index) */
        get rzIdx(): number;

        /**
         * # TODO: Rendering is NOT responsibility of element, pls implement Render method(s) in RenderManager
         * entrypoint method called by `RenderManager` to render the Renderable game element
         * onto rendered element  
         */
        // render(ctx: CanvasRenderingContext2D): void;
}
