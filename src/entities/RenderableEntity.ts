import { Entity } from "./Entity.js";
import type { Renderable } from "../graphics/Renderable.js";

/** Base class for Entities that can be rendered.*/
export abstract class RenderableEntity extends Entity implements Renderable {
        protected _rx: number;
        protected _ry: number;
        protected _rt: number;

        protected _rw: number;
        protected _rh: number;

        protected _zIdx: number;

        /**
         * Creates a RenderableEntity.
         * @param x initial real-space x coordinate.
         * @param y initial real-space y coordinate.
         * @param speed movement speed.
         * @param rw render width as a viewport fraction.
         * @param rh render height as a viewport fraction.
         * @param zIdx rendering priority.
         * @param rx initial render-layer x coordinate.
         * @param ry initial render-layer y coordinate.
         */
        constructor(x: number, y: number, speed: number, rw: number, rh: number, zIdx: number, rx: number = x, ry: number = y) {
                super(x, y, speed);

                this._rx = rx;
                this._ry = ry;
                this._rt = 0;

                this._rw = rw;
                this._rh = rh;

                this._zIdx = zIdx;
        }

        /** Returns the rendering priority. */
        public get zIdx(): number {
                return this._zIdx;
        }

        /** Renders the Entity. */
        public abstract render(): void;
}