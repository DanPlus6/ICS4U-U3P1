import { Render2DData } from "../graphics/Render2DData.js";
import type { Sprite } from "../graphics/Sprite.js";
import type { Vec2 } from "../utils/Vec2.js";
import { RealParticle } from "./RealParticle.js";

export class SmokeParticle extends RealParticle{
        protected stationary: boolean;

        /**
         * Create a SmokeParticle.
         * @param position the initial world position.
         * @param velocity the initial velocity.
         * @param life the remaining lifetime in simulation ticks.
         * @param sprites the available smoke sprites.
         */
        constructor(position: Vec2, velocity: Vec2, life: number, sprites: [Sprite, ...Sprite[]]){
                super(position, velocity, life, sprites);
                this.stationary = false;
        }

        /**
         * Updates Smoke movement and remaining lifetime.
         */
        public override update(): void {
                if(!this.stationary) this.motion.update();

                this.decreaseLife();
        }

        /**
         * Handles interactions with other simulation objects.
         * @param o the object Smoke interacts with.
         */
        public interact(o: object): void {
                if (this.stationary) return;
                if ("blocksSmoke" in o && o.blocksSmoke == true) this.stationary = true;
        }

        /**
         * Provides the rendering information for Smoke
         * @returns the data required to render this particle.
         */
        public override getRenderData(): Render2DData {
                const position: Vec2 = this.motion.getPosition();
                const sprite: Sprite = this.sprites[0];
                // TODO: Convert world coords to screen coords using Canvas
                // TODO: Select the appropriate Smoke sprite
                console.error("getRenderData() not implemented");

                return new Render2DData(position.x, position.y, 0, sprite);
        }

        /**
         * Indicates whether this particle can cook Food.
         */
        public get canCookFood(): boolean {
                return true;
        }
}