import { CONFIG } from "../CONFIG.ts";
import { type Renderable } from "../graphics/Renderable.ts";

/**
 * A singleton "manager" class for managing all rendering
 */
export class RenderManager {
        /** store singleton instance */
        private static _inst: RenderManager;

        /** HTML5 canvas element */
        public cv: HTMLCanvasElement;
        /** HTML5 canvas 2d rendering context */
        public ctx: CanvasRenderingContext2D;
        /** game canvas height */
        public cvh: number;
        /** game canvas width */
        public cvw: number;

        /**
         * sorted rendering queue referencing active renderable game elements
         * for implementing layering
         */
        private rQueue: Renderable[] = [];

        private constructor() {
                this.cv = document.getElementById(CONFIG.CANVAS_ID) as HTMLCanvasElement;
                this.ctx = this.cv.getContext('2d') as CanvasRenderingContext2D;

                this.cvh = this.cv.clientHeight;
                this.cvw = this.cv.clientWidth;
        }

        /**
         * (lazy-load) get instance of RenderManager singleton
         */
        public static inst(): RenderManager {
                if (!RenderManager._inst) {
                        RenderManager._inst = new RenderManager();
                }
                return RenderManager._inst;
        }
        

        /** timestamp of last frame update for calculating time between each frame */
        private lastUpdateTime: DOMHighResTimeStamp = 0;
        /** time between each frame based on client FPS */
        private dT: DOMHighResTimeStamp = 0;

        /** update time data based on client FPS */
        private updateTime(curTime: DOMHighResTimeStamp): void {
                this.dT = (curTime - this.lastUpdateTime);
                this.lastUpdateTime = curTime;
        }

        /** render current frame */
        private renderFrame(): void {
                if (!this.ctx) {
                        console.error("[RenderManager.renderFrame()]: `ctx` 2d canvas renderind context unavailable");
                        return;
                }

                this.rQueue.sort((a, b) => a.rzIdx - b.rzIdx);
                this.rQueue.forEach(gmElem => {
                        gmElem.render(this.ctx);
                });

        }

        /** clears the entire game canvas */
        public clear(): void {
                if (!this.ctx) {
                        console.error("[RenderManager.clear()]: `ctx` 2d canvas renderind context unavailable");
                        return;
                }
                this.ctx.clearRect(0, 0, this.cvw, this.cvh);
        }
}
