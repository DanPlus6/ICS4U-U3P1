import type { Render2DData } from "../graphics/Render2DData.js";
import type { Renderable } from "../graphics/Renderable.js";
import type { Sprite } from "../graphics/Sprite.js";
import { Kinematic2D } from "./Kinematic2D.js";

export abstract class RealParticle implements Renderable{
        protected life: number;
        protected sprites: [Sprite, ...Sprite[]];
        protected motion: Kinematic2D;
        protected _zIdx: number;


        /**
         * Creates a simulation particle.
         * @param x initial horizontal world position.
         * @param y initial vertical world position.
         * @param vx initial horizontal velocity.
         * @param vy initial vertical velocity.
         * @param life remaining lifetime in simulation ticks.
         * @param sprites available particle sprites.
         * @param zIdx rendering priority.
         */
        constructor (x: number, y: number, vx: number, vy: number, life: number, sprites: [Sprite, ...Sprite[]], zIdx: number = 0){
                this.life = life;
                this.sprites = [sprites[0], ...sprites.slice(1)];
                this.motion = new Kinematic2D(x,y,vx,vy);
                this._zIdx = zIdx;
        }

        public abstract update(): void;
        public abstract interact(o: object): void;
        public abstract render(): void;

        /**
         * Returns the rendering priority.
         */
        public get zIdx(): number {
                return this._zIdx;
        }

        /**
         * Returns the remaining particle lifetime.
         */
        public getLife(): number {
                return this.life;
        }

        /**
         * Checks whether the particle has expired.
         */
        public isExpired(): boolean {
                return this.life <= 0;
        }

        /**
         * Decreases the remaining lifetime by one tick.
         */
        protected decreaseLife(): void {
                if (this.life > 0) this.life--;
        }
}