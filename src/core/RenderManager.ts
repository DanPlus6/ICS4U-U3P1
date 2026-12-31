// ==================================
// manager for all rendering updates
// ==================================


import { CONFIG } from "../GLOBAL_CONFIG.ts";
import { type Renderable } from "../graphics/Renderable.ts";


/** HTML5 canvas element */
export let cv: HTMLCanvasElement;
/** HTML5 canvas 2d rendering context */
export let ctx: CanvasRenderingContext2D;
/** game canvas height */
export let cvh: number;
/** game canvas width */
export let cvw: number;

/** rendering queue containing references to active renderable game elements */
let queue: Renderable[];
/** whether queue was updated; this is to avoid re-sorting queue each frame */
let queueUpdated = false;

/** timestamp of last frame update for calculating time between each frame */
let lastT: DOMHighResTimeStamp = 0;
/** time between each frame based on client FPS */
let deltaT: DOMHighResTimeStamp = 0;
/** callstack id of current animation frame function */
let loopId: number;

/** whether manager was initialized */
let inst = false;

/** intiialize the RenderManager */
export function init() {
        if (inst) return;

        cv = document.getElementById(CONFIG.CANVAS_ID) as HTMLCanvasElement;
        ctx = cv.getContext('2d') as CanvasRenderingContext2D;

        cvh = cv.clientHeight;
        cvw = cv.clientWidth;

        queue = new Array<Renderable>();

        inst = true;
}

/** 
 * add a renderable element to the view-layer
 * @param e renderable element to register
 */
export function register(el: Renderable): void {
        queue.push(el);
        queueUpdated = true;
}

/** 
 * removes a renderable element from the view-layer
 * @param el renderable element to remove
 * @returns whether element was found (and removed)
 */
export function remove(el: Renderable): boolean {
        for (let i = 0; i < queue.length; ++i) {
                if (queue[i]!.id == el.id) {
                        queue.splice(i, 1);
                        return true;
                }
        }

        return false;
}

/** 
 * update time data based on client FPS
 * @param t current time
 */
function updateTime(t: DOMHighResTimeStamp): void {
        deltaT = (t - lastT);
        lastT = t;
}

/** clears the entire game canvas */
function clearCv(): void {
        if (!inst) {
                console.error("RenderManager.clear: called before RenderManager initialization");
                return;
        }
        ctx.clearRect(0, 0, cvw, cvh);
}

// # TODO:
// - fix render responsibility; objects should not draw themselves
// - update time each frmae
// - figure out how to update according to the frame while taking into account tick updates
/** processes updates for renderable elements for a singular frame */
function processFrame(): void {
        if (!inst) {
                console.error("RenderManager.renderFrame: called before RenderManager initialization");
                return;
        }
        clearCv();

        if (queueUpdated) queue.sort((a,b) => a.rzIdx - b.rzIdx);
        for (const el of queue) el.render(ctx);
        queueUpdated = false;
}

/** 
 * recursively runs render loop, rendering each frame
 * @param t current time
 */
export function renderFrame(t: DOMHighResTimeStamp): void {
        processFrame();

        loopId = requestAnimationFrame(
                (t: DOMHighResTimeStamp) => renderFrame(t)
        );
}
