import type { Sprite } from "../graphics/Sprite.js";
import { Block } from "./Block.js";
import type { Flame } from "./Flame.js";

export class Campfire extends Block {
        private static readonly EMIT_INTERVAL: number = 10;
        private static readonly ANIM_INTERVAL: number = 3;
        private static readonly RENDER_WIDTH: number = 1 / 20;
        private static readonly RENDER_HEIGHT: number = 1 / 30;
        private static readonly Z_IDX: number = 0;
        private static readonly FLAME_OFFSET_X: number = 0;
        private static readonly FLAME_OFFSET_Y: number = -20;
        
        private emitTimer: number;
        private animTimer: number;
        private lit: boolean;

        private flame: Flame;
        private inactiveSprite: Sprite;

        constructor(worldX: number, worldY: number, speed: number, inactiveSprite: Sprite, flame: Flame){
                super(worldX,worldY,speed, Campfire.RENDER_WIDTH, Campfire.RENDER_HEIGHT, Campfire.Z_IDX);

                this.emitTimer = 0;
                this.animTimer = 0;
                this.lit = false;

                this.flame = flame;
                this.inactiveSprite = inactiveSprite;
        }

        /** Gets whether the Campfire should be rendered. */
        public override get visibility(): boolean { return this.isActive; }

        /** Ignites the Campfire. */
        public ignite(): void {
                if (this.lit) return;

                this.lit = true;
                this.flame.setLit(true);

                this.emitTimer = 0;
                this.animTimer = 0;

                this.flame.resetAnimation();
        }

        /** Extinguishes the Campfire. */
        public extinguish(): void {
                if (!this.lit) return;

                this.lit = false;
                this.flame.setLit(false);
                this.emitTimer = 0;
                this.animTimer = 0;

        }

        /** Updates flame animation and Smoke emission. */
        public override update(): void {
                this.syncFlamePosition();

                if (!this.lit) return;

                this.updateFlame();

                this.emitTimer++;

                if (this.emitTimer >= Campfire.EMIT_INTERVAL) {
                        this.emitSmoke();
                        this.emitTimer = 0;
                }
        }

        /** Advances the flame animation. */
        private updateFlame(): void {
                this.animTimer++;

                if (this.animTimer >= Campfire.ANIM_INTERVAL) {
                        this.flame.advanceFrame();
                        this.animTimer = 0;
                }
        }

        /** Requests a SmokeParticle from ParticleManager. */
        private emitSmoke(): void {
                // TODO: Request a SmokeParticle from ParticleManager.
                // TODO: Use the Campfire's current world position.
        }

        /**
         * Handles interactions with particles that change Campfire state.
         * @param o the object Campfire interacts with.
         */
        public override interact(o: object): void {
                if ("canIgniteCampfire" in o && o.canIgniteCampfire == true) {
                        this.ignite();
                        return;
                }

                if ("canExtinguishCampfire" in o && o.canExtinguishCampfire == true) this.extinguish();
        }

        /** Get current sprite representing the Campfire's current state. */
        public override get sprite(): Sprite {
                return this.inactiveSprite;
        }

        /** Sync the Flame positioning with the Campfire position.  */
        private syncFlamePosition(): void {
                this.flame.setPosition(this.worldX + Campfire.FLAME_OFFSET_X, this.worldY + Campfire.FLAME_OFFSET_Y);
        }

        /** Sync the Flame and Campfire positions when dragging the object.  */
        public override drag(x: number, y: number): void {
                super.drag(x,y);
                this.syncFlamePosition();
        }
}