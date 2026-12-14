import type { Render2DData } from "../graphics/Render2DData.js";
import type { Renderable } from "../graphics/Renderable.js";
import type { Sprite } from "../graphics/Sprite.js";
import type { Vec2 } from "../utils/Vec2.js";
import { Kinematic2D } from "./Kinematic2D.js";

export abstract class RealParticle implements Renderable{
        protected life: number;
        protected sprites: [Sprite, ...Sprite[]];
        protected motion: Kinematic2D;

        /**
         * Creates a simulation particle.
         * @param position the initial world position.
         * @param velocity the initial velocity.
         * @param life the remaining lifetime in simulation ticks.
         * @param sprites the available particle sprites.
         */
        constructor (position: Vec2, velocity: Vec2, life: number, sprites: [Sprite, ...Sprite[]]){
                this.life = life;
                this.sprites = [sprites[0], ...sprites.slice(1)];
                this.motion = new Kinematic2D(position, velocity);
        }
        public abstract update(): void;
        public abstract interact(o: object): void;
        public abstract getRenderData(): Render2DData;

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