import type { Sprite } from "./Sprite.js";

/** Defines the information required to render an object. */
export interface Renderable {
        readonly rx: number;
        readonly ry: number;
        readonly rw: number;
        readonly rh: number;
        readonly rt: number;
        readonly zIdx: number;
        readonly sprite: Sprite;
}
