import { type Renderable } from "../graphics/Renderable.ts";

export class RenderManager {
        /** store singleton instance */
        static #inst: RenderManager;
        /** HTML5 canvas element */
        public readonly cv: HTMLCanvasElement;
        /** HTML5 canvas 2d rendering context */
        public readonly ctx: CanvasRenderingContext2D;
        /** game canvas height */
        public readonly cvh: number;
        /** game canvas width */
        public readonly cvw: number;
        /**
         * rendering queue holding references to each active renderable game element
         *
         * due to `CanvasRenderingContext2D` not having a
         */
        private renderQueue: Renderable[] = [];

        private constructor(canvasId: string) {
                this.cv = document.getElementById(canvasId) as HTMLCanvasElement;
                this.ctx = this.cv.getContext('2d') as CanvasRenderingContext2D;

                this.cvh = this.cv.clientHeight;
                this.cvw = this.cv.clientWidth;
        }

        /**
         * get "THE" instance of RenderManager singleton
         */
        public static inst(canvasId?: string): RenderManager {
                if (!RenderManager.#inst && canvasId && canvasId.trim()) {
                        RenderManager.#inst = new RenderManager(canvasId);
                }
                return RenderManager.#inst;
        }
        

        /** timestamp of last frame update as reference for calculation time between each frame */
        private lastUpdateTime: DOMHighResTimeStamp = 0;
        /** delta time; time between each frame based on current client FPS */
        private dT: DOMHighResTimeStamp = 0;

        /** update time data based on client FPS */
        private updateTime(curTime: DOMHighResTimeStamp): void {
                this.dT = (curTime - this.lastUpdateTime);
                this.lastUpdateTime = curTime;
        }

        /** private callback to re-render everything per frame */
        private renderFrame(): void {
                this.renderQueue.sort((a, b) => a.zIdx - b.zIdx);
                this.renderQueue.forEach(gmElem => {
                        if (!gmElem.visibility) return;
                        gmElem.render();
                });

        }

        /**
         * clears the entire Canvas
         * TODO: fully integrate with present system
         * TODO: how to not clear constant ui such as inventory and world frames
         */
        public clear(): void {
                if(this.ctx == null){
                        console.error("Canvas context unavailable.");
                        return;
                }
                this.ctx.clearRect(0, 0, this.element.width, this.element.height);
        }

        /**
         * Draws a Renderable object onto the Canvas
         * @param r the object to render
         * 
         * # TODO: fully merge with current system
         */
        public draw(r: Renderable): void {

                if(this.ctx == null){
                        console.error("Canvas context unavailable");
                        return;
                }


                data.sprite.draw(this.ctx, data.screenX, data.screenY);
        }

        
}
