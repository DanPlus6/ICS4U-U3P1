import { mouseX, mouseY } from './InputManager.ts';
import * as RenderManager from '../core/RenderManager.ts';

/** Converts the mouse position (page pixels) to canvas fractions (0-1); null if not over the canvas. */
export function mouseToSim(): { x: number; y: number } | null {
        const box = RenderManager.cv.getBoundingClientRect();
        const x = (mouseX - window.scrollX - box.left) / box.width;
        const y = (mouseY - window.scrollY - box.top) / box.height;

        return (x >= 0 && x <= 1 && y >= 0 && y <= 1) ? { x, y } : null;
}