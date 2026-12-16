import { Entity } from "./Entity.js";
import type { Renderable } from "../graphics/Renderable.js";
import type { Sprite } from "../graphics/Sprite.js";

/** Base class for Entities that can be rendered.*/
export abstract class RenderableEntity extends Entity implements Renderable {
        protected _rx: number;
        protected _ry: number;
        private _rxOffset: number;
        private _ryOffset: number;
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

                this._rxOffset = rx - x;
                this._ryOffset = ry - y;
        }

        /** Gets the sprite's horizontal render-layer coordinate. */
        public get rx(): number {
                return this._rx;
        }
        
        /** Gets the sprite's vertical render-layer coordinate. */
        public get ry(): number {
                return this._ry;
        }
        
        /** Gets the sprite's render width as a viewport fraction. */
        public get rw(): number {
                return this._rw;
        }

        /** Gets the sprite's render height as a viewport fraction. */
        public get rh(): number {
                return this._rh;
        }

        /** Gets the sprite's render-layer rotation angle in radians. */
        public get rt(): number {
                return this._rt;
        }

        /** Gets the rendering priority of the object. */
        public get zIdx(): number {
                return this._zIdx;
        }

        /** Gets whether the particle should be rendered. */
        public get visibility(): boolean {
                return true;
        }

        /** Gets the sprite representing the Entity's current appearance. */
        public abstract get sprite(): Sprite;

        /** Synchronizes the render position with the real-space position. */
        protected syncRenderPosition(): void {
                this._rx = this.worldX + this._rxOffset;
                this._ry = this.worldY + this._ryOffset;
        }

        /** Updates real-space and render-space positions while dragging. */
        public override drag(x: number, y: number): void {
                super.drag(x, y);
                this.syncRenderPosition();
        }
}