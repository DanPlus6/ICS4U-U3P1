import { AssetLoader } from "../graphics/AssetLoader.js";
import { Block } from "./Block.js";
import type { Entity } from "./Entity.js";
import { SmokeParticle } from "./SmokeParticle.js";
import { CONFIG } from "../CONFIG.js";

export class Campfire extends Block {
        private static readonly EMIT_INTERVAL: number = 10;
        private static readonly ANIM_INTERVAL: number = 3;
        private static readonly RENDER_WIDTH: number = 1 / 20;
        private static readonly RENDER_HEIGHT: number = 1 / 30;
        private static readonly Z_IDX: number = 0;

        
        private emitTimer: number;
        private animTimer: number;
        private frame: number;
        private lit: boolean;
        private inactiveImage: HTMLImageElement;
        private flameImages: HTMLImageElement[];
        private spawn: (e: Entity) => void;


        /**
         * Creates an unlit Campfire at the specified world coordinates.
         * @param worldX the initial horiontal world position.
         * @param worldY the intiial vertical world position.
         * @param speed the movement speed.
         * @param inactiveImage inactiveImage the image shown while the Campfire is unlit.
         * @param flameImages flameImages the burning animation frames shown while the Campfire is lit.
         * @param spawn adds a new particle to the simulation.
         */
        constructor(worldX: number, worldY: number, speed: number, inactiveImage: HTMLImageElement, flameImages: HTMLImageElement[], spawn: (e: Entity) => void){

                super(worldX,worldY, Infinity, speed, Campfire.RENDER_WIDTH, Campfire.RENDER_HEIGHT, Campfire.Z_IDX);

                this.emitTimer = 0;
                this.animTimer = 0;
                this.frame = 0;
                this.lit = false;

                this.inactiveImage = inactiveImage;
                this.flameImages = [...flameImages];
                this.spawn = spawn;
        }

	/** Gets whether the Campfire should be rendered. */
	public override get visibility(): boolean { return this.isActive; }

	/** Gets the image for the Campfire's current state (inactive, or the current flame frame). */
	public override get image(): HTMLImageElement {
		if (!this.lit) return this.inactiveImage;

		return this.flameImages[this.frame] ?? this.inactiveImage;
	}

        /** Ignites the Campfire. */
        public ignite(): void {
                if (this.lit) return;

                this.lit = true;

                this.emitTimer = Campfire.EMIT_INTERVAL - 1;
                this.animTimer = 0;

                this.resetAnimation();
        }

        /** Extinguishes the Campfire. */
        public extinguish(): void {
                if (!this.lit) return;

                this.lit = false;
                this.emitTimer = 0;
                this.animTimer = 0;

        }

        /** Checks nearby objects, then updates flame animation and Smoke emission. */
        public override update(): void {
                // each entity checks its own neighbours and handles the interaction itself

                this.interactWithNearby();

                if (!this.lit) return;

                this.updateFlame();

                this.emitTimer++;

                if (this.emitTimer >= Campfire.EMIT_INTERVAL) {
                        this.emitSmoke();
                        this.emitTimer = 0;
                }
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

	/** Advances the flame animation. */
	private updateFlame(): void {
		this.animTimer++;

		if (this.animTimer >= Campfire.ANIM_INTERVAL) {
			this.advanceFrame();
			this.animTimer = 0;
		}
	}

        /** Advances to the next animation frame. */
        public advanceFrame(): void {
                const count = this.flameImages.length;
                this.frame = (this.frame + 1 + Math.floor(Math.random() * (count - 1))) % count;
        }

        /** Resets the animation to its first frame. */
        public resetAnimation(): void {
                this.frame = 0;
        }

	/** Creates a SmokeParticle at the Campfire's position. */
	private emitSmoke(): void {
		const images = AssetLoader.inst().get("smoke") as [HTMLImageElement, ...HTMLImageElement[]];
                const x = this.worldX + 0.015 + Math.random() * 0.01;
                const vy = -CONFIG.SMOKE.RISE_SPEED - Math.random() * CONFIG.SMOKE.RISE_VARIATION;
                this.spawn(new SmokeParticle(x, this.worldY - 0.012, 0, vy, CONFIG.SMOKE.LIFE, images));
	}

        /** Snaps the Campfire to the simulation grid when it is dropped. */
        public override drop(): void {
                super.drop();
                const ox = this.worldX;
                const oy = this.worldY;

                this._x = Math.round(ox / CONFIG.SPATIAL_CELL_WIDTH) * CONFIG.SPATIAL_CELL_WIDTH;
                this._y = Math.round(oy / CONFIG.SPATIAL_CELL_HEIGHT) * CONFIG.SPATIAL_CELL_HEIGHT;

                this.syncRenderPosition();
                this.grid.move(ox, oy, this);
        }
}
