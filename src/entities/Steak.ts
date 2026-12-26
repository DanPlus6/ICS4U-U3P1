import { CONFIG } from "../CONFIG.js";
import { CookingParticle } from "./CookingParticle.js";
import { addEntity } from "../core/Registry.js";
import { Food } from "./Food.js";

export type CookingImages = [
        HTMLImageElement, HTMLImageElement, HTMLImageElement,
        HTMLImageElement, HTMLImageElement, HTMLImageElement,
        HTMLImageElement, HTMLImageElement, HTMLImageElement
];

export type SteakArgs = {
	x: number;
	y: number;
	speed: number;
	images: CookingImages;
	zIdx: number;
};

/** Represents a Food Entity that can be cooked by Smoke. */
export class Steak extends Food {
        private static readonly RENDER_WIDTH: number = 1 / 20;
        private static readonly RENDER_HEIGHT: number = 1 / 30;
        private static readonly MAX_COOK_HP: number = 180;
        private static readonly COOK_HP_PER_STAGE: number = 20;
        private static readonly EMIT_INTERVAL: number = 5;
        private cookHp: number;
        private images: CookingImages;
        private emitTimer: number;
        private exposed: boolean;

        /**
         * Creates a raw Steak.
         */
        constructor({x, y, speed, images, zIdx }: SteakArgs) {
                super(x, y, Infinity, speed, Steak.RENDER_WIDTH, Steak.RENDER_HEIGHT, zIdx);

                this.cookHp = 0;
                this.images = [...images] as CookingImages;
                this.emitTimer = 0;
                this.exposed = false;
        }

        /** Checks nearby objects, then updates cooking progression and visual particle emission. */
        public override update(): void {
                // each entity checks its own neighbours (SpatialGrid) and handles the interaction itself

                this.interactWithNearby();

                if (this.exposed){
                        this.emitTimer++;
                        const delay = Steak.EMIT_INTERVAL - Math.floor(this.getCookingStage() / 3);

                        if (this.emitTimer >= delay){
                                this.emitCookingParticle();
                                this.emitTimer = 0;
                        }
                }
                else{
                        this.emitTimer = 0;
                }

                this.exposed = false;
        }

        /**
         * Handles interactions with other simulation objects.
         * @param o the object Steak interacts with.
         */
        public override interact(o: object): void {
                if ("canCookFood" in o && o.canCookFood == true){
                        if (!this.exposed && this.cookHp < Steak.MAX_COOK_HP){
                                this.increaseCookHp();
                                this.exposed = true;
                        }
                }
        }

        /** Updates the image corresponding to Steak's cooking stage. */
        public override get image(): HTMLImageElement { return this.images[this.getCookingStage()] ?? this.images[0]; }

        /**
         * Determines the current cooking stage.
         * @returns The cooking sprite index (0-8).
         */
        private getCookingStage(): number { return Math.min(Math.floor(this.cookHp / Steak.COOK_HP_PER_STAGE), 8); }

        /** Increases cooking exposure without exceeding the maximum. */
        private increaseCookHp(): void {
                if (this.cookHp < Steak.MAX_COOK_HP) this.cookHp++;
        }

        /** Requests a CookingParticle from ParticleManager. */
        private emitCookingParticle(): void {
                const x = this.worldX + Math.random() * (this.rw - 0.01);
                addEntity(new CookingParticle({x, y: this.worldY, life: CONFIG.STEAM.LIFE, cookingStage: this.getCookingStage(), zIdx: CONFIG.STEAM.LAYER}));
        }
}