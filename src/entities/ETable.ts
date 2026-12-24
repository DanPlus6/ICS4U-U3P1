import { AssetLoader } from "../graphics/AssetLoader.js";
import { Block } from "./Block.js";
import type { Entity } from "./Entity.js";
import { EParticle } from "./EParticle.js";

/** Class for the Enchantment Table */
export class ETable extends Block{
        /** The Emission Interval for the Enchantment Particles */
        private static readonly EMIT_INTERVAL = 10;
        /** The Enchantment Table Render Width in viewport ratio */
        private static readonly RENDER_WIDTH = 1/20;
        /** The Enchantment Table Render Height in viewport ratio */
        private static readonly RENDER_HEIGHT = 1/30;
        /** The current timer for emitting particles */
        private emitTimer = 0;
        /** The enchatment particle images */
        private eParticlesImages: [HTMLImageElement, ...HTMLImageElement[]];
        /** The enchantment table image */
        private eTableImage: HTMLImageElement;
        /** The spawn function from the EntityManager */
        private spawn: (e: Entity) => void;
        /** The speed of the enchantment particle */
        private particleSpeed: number;
        /** The life of the enchantment particle */
        private particleLife: number
        /**
         * Creates the Enchantment Table
         * @param x The x coordinate
         * @param y The y coordinate
         * @param eTableImage The enchantment table image
         * @param spawn The spawn function from EntityManager
         * @param particleLife The life of the enchantment particle
         * @param particleSpeed The speed of the enchantment particle
         */
        constructor(x: number, y: number, eTableImage: HTMLImageElement, spawn: (e: Entity) => void, particleLife: number, particleSpeed: number,){
                super(x, y, Infinity, 0, ETable.RENDER_WIDTH, ETable.RENDER_HEIGHT, 0);
                this.eTableImage = eTableImage;
                this.spawn = spawn;
                this.particleLife = particleLife;
                this.particleSpeed = particleSpeed;
        }
        public override get image(): HTMLImageElement {
                return this.eTableImage;
        }
        public override update(): void {
                if (this.emitTimer == ETable.EMIT_INTERVAL){
                        this.spawnEParticle();
                        this.emitTimer = 0;
                }
                this.emitTimer++;
        }
        public override interact(o: object): void {
                console.error(`This block cannot be interacted with`);
        }
        /** Create the EnchantmentTable Particle */
        public spawnEParticle(){
                this.eParticlesImages = AssetLoader.inst().get(`eParticle`) as [HTMLImageElement, ...HTMLImageElement[]];
                let x: number = Math.floor(Math.random() * (this.worldX + 10 - this.worldX + 1) + this.worldX);
                this.spawn(new EParticle(x, this.worldY, this.particleLife, this.particleSpeed, this.zIdx - 1, this.eParticlesImages));
        } 

}