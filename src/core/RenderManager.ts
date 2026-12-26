import { CONFIG } from "../CONFIG.ts";
import { type Renderable } from "../graphics/Renderable.ts";

/**
 * lazy-loaded/instantiatiated singleton, manages all rendering updates
 */
export class RenderManager {
        /** HTML5 canvas element */
        public cv: HTMLCanvasElement;
        /** HTML5 canvas 2d rendering context */
        public ctx: CanvasRenderingContext2D;
        /** game canvas height */
        public cvh: number;
        /** game canvas width */
        public cvw: number;

        /** whether render loop has started */
        private lock: boolean;

        /** current callstack id of animation frame */
        private frameId: number;

        /**
         * sorted rendering queue referencing active renderable game elements
         * for implementing layering
        */
        private queue: Renderable[];
        /** whether queue was updated; this is to avoid re-sorting queue each frame */
        private updated = false;

        private static _inst: RenderManager;
        private constructor() {
                this.cv = document.getElementById(CONFIG.CANVAS_ID) as HTMLCanvasElement;
                this.ctx = this.cv.getContext('2d') as CanvasRenderingContext2D;

                this.cvh = this.cv.clientHeight;
                this.cvw = this.cv.clientWidth;

                this.queue = new Array<Renderable>();
                this.lock = false;
        }

        /**
         * get the instance of RenderManager singleton
         */
        public static inst(): RenderManager {
                if (!RenderManager._inst) RenderManager._inst = new RenderManager();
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

        /** starts render loop */
        public requestStart(): boolean {
                if (this.lock) return false;
                else {

                }
        }

        /** clears the entire game canvas */
        private clearCv(): void {
                if (!this.ctx) {
                        console.error("[RenderManager.clear()]: `ctx` 2d canvas renderind context unavailable");
                        return;
                }
                this.ctx.clearRect(0, 0, this.cvw, this.cvh);
        }

        /** render current frame */
        private renderFrame(): void {
                if (!this.ctx) {
                        console.error("[RenderManager.renderFrame()]: `ctx` 2d canvas renderind context unavailable");
                        return;
                }
                this.clearCv();
                
                if (this.updated) this.queue.sort((a, b) => a.rzIdx - b.rzIdx);
                for (const e of this.queue) e.render(this.ctx);
                this.updated = false;
        }

        /** add a renderable element to the view-layer (render-queue) */
        public insert(e: Renderable): void {
                this.queue.push(e);
                this.updated = true;
        }

        /** removes a renderable element to the view-layer (render-queue) */
        public remove(e: Renderable): void {
                for (let i = 0; i < this.queue.length; ++i) {
                        if (this.queue[i]!.id == e.id) this.queue.splice(i, 1);
                }
        }
}
