import type { Render2DData } from "./Render2DData.js";

/**
 * Defines the capability to provide 2D rendering information.
 */
export interface Renderable {
        getRenderData(): Render2DData;
}
