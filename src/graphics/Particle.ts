import type { Renderable } from "./Renderable.js";
import type { Sprite } from "./Sprite.js";

export abstract class Particle implements Renderable{
        protected life: number;
        protected alpha: number;
        protected sprites: [Sprite, ...Sprite[]];

        protected _rx: number;
        protected _ry: number;
        protected _rt: number;
        protected _rw: number;
        protected _rh: number;
        protected _zIdx: number;


        /**
         * Creates a visual-only particle.
         * @param x initial render-layer x coordinate.
         * @param y initial render-layer y coordinate.
         * @param life remaining lifetime in simulation ticks.
         * @param sprites available particle sprites.
         * @param rw render width as a viewport fraction.
         * @param rh render height as a viewport fraction.
         * @param zIdx rendering priority.
         */
        constructor(x: number, y: number, life: number, sprites: [Sprite, ...Sprite[]], rw: number, rh: number, zIdx: number = 0){
                this._rx = x;
                this._ry = y;
                this._rt = 0;

                this._rw = rw;
                this._rh = rh;
                this._zIdx = zIdx;

                this.life = life;
                this.alpha = 1;
                this.sprites = [...sprites] as [Sprite, ...Sprite[]];
        }

        public abstract update(): void;

        /** Gets the sprite representing the particle's current appearance. */
        public abstract get sprite(): Sprite;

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

        /** Decreases the remaining lifetime by one tick. */
        protected decreaseLife(): void {
                if (this.life > 0) this.life--;
        }
}