import { Render2DData } from "../graphics/Render2DData.js";
import type { Sprite } from "../graphics/Sprite.js";
import { Vec2 } from "../utils/Vec2.js";
import { RealParticle } from "./RealParticle.js";

export class SmokeParticle extends RealParticle {
        private static readonly STATIONARY_LIFE: number = 60;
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
                if ("blocksSmoke" in o && o.blocksSmoke == true) this.stopAt(this.motion.getPosition());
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

        /**
         * Indicates whether this particle has stopped moving.
         */
        public get isStationary(): boolean {
                return this.stationary;
        }

        /**
         * Stops Smoke at the specified world position.
         * @param position the position where Smoke becomes stationary.
         */
        public stopAt(position: Vec2): void {
                if (this.stationary) return;

                this.motion.setPosition(position);
                this.motion.setVelocity(new Vec2(0, 0));

                this.stationary = true;
                this.life = SmokeParticle.STATIONARY_LIFE;
        }
}