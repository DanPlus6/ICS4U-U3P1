import type { Sprite } from "../graphics/Sprite.js";
import { RealParticle } from "./RealParticle.js";

export class SmokeParticle extends RealParticle {
        private static readonly STATIONARY_LIFE: number = 60;
        private static readonly MOVING_ALPHA: number = 0.4;
        private static readonly STATIONARY_ALPHA: number = 0.8;
        
        private stationary: boolean;

        /**
         * Create a SmokeParticle.
         * @param x initial horizontal world position.
         * @param y initial vertical world position.
         * @param vx initial horizontal velocity.
         * @param vy initial vertical velocity.
         * @param life remaining lifetime in simulation ticks.
         * @param sprites available Smoke sprites.
         * @param zIdx rendering priority.
         */
        constructor(x: number, y: number, vx: number, vy: number, life: number, sprites: [Sprite, ...Sprite[]], zIdx: number = 0){
                super(x,y,vx,vy, life, sprites, zIdx);
                this.stationary = false;
                this.alpha = SmokeParticle.MOVING_ALPHA;
        }

        /** Updates Smoke movement and remaining lifetime. */
        public override update(): void {
                if(!this.stationary) this.updateMotion();

                this.decreaseLife();
        }

        /**
         * Handles interactions with other simulation objects.
         * @param o the object Smoke interacts with.
         */
        public override interact(o: object): void {
                if (this.stationary) return;
                if ("blocksSmoke" in o && o.blocksSmoke == true) this.stopAt(this.motion.getX(), this.motion.getY());
        }

        /** Indicates whether this particle can cook Food. */
        public get canCookFood(): boolean {
                return true;
        }

        /** Indicates whether this particle has stopped moving. */
        public get isStationary(): boolean {
                return this.stationary;
        }

        /**
         * Stops Smoke at the specified world position.
         * @param x horizontal stopping position.
         * @param y vertical stopping position.
         */
        public stopAt(x: number, y: number): void {
                if (this.stationary) return;

                this.motion.setPosition(x, y);
                this.motion.setVelocity(0,0);

                this.syncRenderPosition();

                this.stationary = true;
                this.alpha = SmokeParticle.STATIONARY_ALPHA;
                this.life = SmokeParticle.STATIONARY_LIFE;
        }
}