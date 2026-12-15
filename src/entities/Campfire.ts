import type { Sprite } from "../graphics/Sprite.js";
import { Block } from "./Block.js";

export class Campfire extends Block {
        private static readonly EMIT_INTERVAL: number = 10;
        private static readonly ANIM_INTERVAL: number = 3;
        private static readonly RENDER_WIDTH: number = 1 / 20;
        private static readonly RENDER_HEIGHT: number = 1 / 30;
        private static readonly Z_IDX: number = 0;
        
        private emitTimer: number;
        private animTimer: number;
        private flameFrame: number;
        private lit: boolean;

        private inactiveSprite: Sprite;
        private flameSprites: Sprite[];

        constructor(worldX: number, worldY: number, speed: number, inactiveSprite: Sprite, flameSprites: Sprite[]){
                super(worldX,worldY,speed, Campfire.RENDER_WIDTH, Campfire.RENDER_HEIGHT, Campfire.Z_IDX);

                this.emitTimer = 0;
                this.animTimer = 0;
                this.flameFrame = 0;
                this.lit = false;

                this.inactiveSprite = inactiveSprite;
                this.flameSprites = [...flameSprites];
        }

        /**
         * Ignites the Campfire
         */
        public ignite(): void {
                this.lit = true;
                this.emitTimer = 0;
                this.animTimer = 0;
                this.flameFrame = 0;
        }

        /**
         * Extinguishes the Campfire.
         */
        public extinguish(): void {
                this.lit = false;
                this.emitTimer = 0;
                this.animTimer = 0;
                this.flameFrame = 0;
        }

        /**
         * Updates flame animation and Smoke emission.
         */
        public override update(): void {
                if (!this.lit) return;

                this.updateFlame();

                this.emitTimer++;

                if (this.emitTimer >= Campfire.EMIT_INTERVAL) {
                        this.emitSmoke();
                        this.emitTimer = 0;
                }
        }

        /**
         * Advances the flame animation.
         */
        private updateFlame(): void {
                if (this.flameSprites.length == 0) return;

                this.animTimer++;

                if (this.animTimer >= Campfire.ANIM_INTERVAL) {
                        this.flameFrame++;

                        if (this.flameFrame >= this.flameSprites.length) {
                                this.flameFrame = 0;
                        }

                        this.animTimer = 0;
                }
        }

        /**
         * Requests a SmokeParticle from ParticleManager.
         */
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

        /**
         * Returns the sprite for the current Campfire state.
         * @returns The appropriate Campfire sprite.
         */
        private getCurrentSprite(): Sprite {
                if (!this.lit) return this.inactiveSprite;

                const sprite: Sprite | undefined = this.flameSprites[this.flameFrame];

                if (sprite == undefined) {
                        console.error("Campfire has no available flame sprites.");
                        return this.inactiveSprite;
                }

                return sprite;
        }

        /**
         * Provides the rendering information for the Campfire.
         */
        public override render(): void {
                const sprite: Sprite = this.getCurrentSprite();

                // TODO: Coordinate world-to-screen conversion with Canvas.
                // TODO: Apply viewport-relative rendering dimensions.
        }
}