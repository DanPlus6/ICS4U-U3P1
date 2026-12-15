// boilerplate code for david

import type { Renderable } from "../graphics/Renderable.js";
import type { Render2DData } from "../graphics/Render2DData.js";

type CanvasPoint = {
        x: number;
        y: number;
}
/** Handles drawing and coordinate conversion for the simulation Canvas. */
export class Canvas {
        private element: HTMLCanvasElement;
        private ctx: CanvasRenderingContext2D | null;

        /**
         * Creates a Canvas wrapper.
         * @param element the HTML Canvas element.
         */
        constructor(element: HTMLCanvasElement) {
                this.element = element;

                const ctx: CanvasRenderingContext2D | null =element.getContext("2d");

                if (ctx == null) console.error("Unable to get Canvas context.");

                this.ctx = ctx;
        }

        /**
         * Clears the entire Canvas.
         */
        public clear(): void {
                if(this.ctx == null){
                        console.error("Canvas context unavailable.");
                        return;
                }
                this.ctx.clearRect(0, 0, this.element.width, this.element.height);
        }

        /**
         * Draws a Renderable object onto the Canvas.
         * @param r the object to render.
         */
        public draw(r: Renderable): void {

                if(this.ctx == null){
                        console.error("Canvas context unavailable");
                        return;
                }

                const data: Render2DData = r.getRenderData();

                data.sprite.draw(this.ctx, data.screenX, data.screenY);
        }

        /**
         * Converts world coordinates into screen coordinates.
         * @param x the world horizontal coordinate.
         * @param y the world vertical coordinate.
         * @returns The corresponding screen coordinates.
         */
        public toScreen(x: number, y: number): Vec2 {
                // TODO: Implement world-to-screen conversion.
                console.error("toScreen() not implemented");
                return { x: x, y: y};
        }

        /**
         * Converts screen coordinates into world coordinates.
         * @param x the screen horizontal coordinate.
         * @param y the screen vertical coordinate.
         * @returns The corresponding world coordinates.
         */
        public toWorld(x: number, y: number): Vec2 {
                // TODO: Implement screen-to-world conversion.
                console.error("toWorld() not implemented");
                return { x: x, y: y};
        }
}