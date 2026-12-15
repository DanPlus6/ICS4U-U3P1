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
        readonly visible: boolean;
        
        private emitTimer: number;
        private animTimer: number;
        private flameFrame: number;
        private lit: boolean;

        private flame: Flame;
        private inactiveSprite: Sprite;
        private flameSprites: Sprite[];

        constructor(worldX: number, worldY: number, speed: number, inactiveSprite: Sprite, flameSprites: Sprite[], flame: Flame){
                super(worldX,worldY,speed, Campfire.RENDER_WIDTH, Campfire.RENDER_HEIGHT, Campfire.Z_IDX);

                this.emitTimer = 0;
                this.animTimer = 0;
                this.flameFrame = 0;
                this.lit = false;

                this.flame = flame;
                this.inactiveSprite = inactiveSprite;
                this.flameSprites = [...flameSprites];
        }

        /** Ignites the Campfire. */
        public ignite(): void {
                this.lit = true;
                this.flame.setLit(true);
                this.emitTimer = 0;
                this.animTimer = 0;
                this.flameFrame = 0;
        }

        /** Extinguishes the Campfire. */
        public extinguish(): void {
                this.lit = false;
                this.flame.setLit(false);
                this.emitTimer = 0;
                this.animTimer = 0;
                this.flameFrame = 0;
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
                if (this.flameSprites.length == 0) return;

                this.animTimer++;

                if (this.animTimer >= Campfire.ANIM_INTERVAL) {
                        this.flameFrame++;

                        if (this.flameFrame >= this.flameSprites.length) {
                                this.flameFrame = 0;
                        }
                        this.flame.setFrame(this.flameFrame);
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

        /** Get current sprite representing the Campfire's current state. */
        public override get sprite(): Sprite {
                return this.getCurrentSprite();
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