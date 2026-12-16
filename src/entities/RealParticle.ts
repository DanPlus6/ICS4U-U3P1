import type { Renderable } from "../graphics/Renderable.js";
import type { Sprite } from "../graphics/Sprite.js";
import { Kinematic2D } from "./Kinematic2D.js";

export abstract class RealParticle implements Renderable{
        protected life: number;
        protected sprites: [Sprite, ...Sprite[]];
        protected motion: Kinematic2D;

        protected _rx: number;
        protected _ry: number;
        protected _rt: number;
        protected _rw: number;
        protected _rh: number;
        protected _zIdx: number;
        protected alpha: number = 1;


        /**
         * Creates a simulation particle.
         * @param x initial horizontal world position.
         * @param y initial vertical world position.
         * @param vx initial horizontal velocity.
         * @param vy initial vertical velocity.
         * @param life remaining lifetime in simulation ticks.
         * @param sprites available particle sprites.
         * @param zIdx rendering priority.
         * @param rw render width as a viewport fraction.
         * @param rh render height as a viewport fraction.
         */
        constructor (x: number, y: number, vx: number, vy: number, life: number, sprites: [Sprite, ...Sprite[]], zIdx: number = 0, rw: number = 1 / 100, rh: number = 1 / 100){
                this.life = life;
                this.sprites = [sprites[0], ...sprites.slice(1)];
                this.motion = new Kinematic2D(x,y,vx,vy);

                this._rx = x;
                this._ry = y;
                this._rt = 0;
                this._rw = rw;
                this._rh = rh;
                this._zIdx = zIdx;
        }

        public abstract update(): void;
        public abstract interact(o: object): void;
       
        /** Gets the sprite representing the particle's current appearance. */
        public get sprite(): Sprite {
                return this.sprites[0];
        }

        /** Gets the sprite's horizontal view-layer coordinate. */
        public get rx(): number {
                return this._rx;
        }
        
        /** Gets the sprite's vertical view-layer coordinate. */
        public get ry(): number {
                return this._ry;
        }

        /** Gets the sprite's view-layer width as a viewport fraction. */
        public get rw(): number {
                return this._rw;
        }

        /** Gets the sprite's view-layer height as a viewport fraction. */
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
                return !this.isExpired();
        }

        /** Gets the particle's visual opacity. */
        public get opacity(): number {
                return this.alpha;
        }

        /** Synchronizes render coordinates with the current world position. */
        protected syncRenderPosition(): void {
                this._rx = this.motion.getX();
                this._ry = this.motion.getY();
        }

        /** Updates particle motion and synchronizes its render position. */
        protected updateMotion(): void {
                this.motion.update();
                this.syncRenderPosition();
        }

        /** Returns the remaining particle lifetime. */
        public getLife(): number {
                return this.life;
        }

        /** Checks whether the particle has expired. */
        public isExpired(): boolean {
                return this.life <= 0;
        }

        /** Decreases the remaining lifetime by one tick. */
        protected decreaseLife(): void {
                if (this.life > 0) this.life--;
        }
}
