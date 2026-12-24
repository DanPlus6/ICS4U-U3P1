import type { Entity } from "../entities/Entity";
import { ETable } from "../entities/ETable";
import { AssetLoader } from "../graphics/AssetLoader";
import { SpawnItem } from "./SpawnItem";

/** Class to spawn the Enchantment Table */
export class SpawnETable extends SpawnItem{
        /** The render width of the ETable in ratios of viewport */
        private static readonly RENDER_WIDTH = 1/20;
        /** The render height of the ETable in ratios of viewport */
        private static readonly RENDER_HEIGHT = 1/30;
        /** The spawn function from EntityManager */
        private create: (e: Entity) => void;
        /** The sprites of the Enchanting Table */
        private ETableSprites: [HTMLImageElement, ...HTMLImageElement[]];
        /** The enchantment particle life */
        private particleLife: number;
        /** The enchantment particle speed */
        private particleSpeed: number;
        

        /**
         * Creates the SpawnETable
         * @param x The x coordinate
         * @param y The y coordinate
         * @param width The width of the "spawn egg" of the Enchanting Table
         * @param height The height of the "spawn egg" of the Enchanting Table
         * @param rotAngle The rotation angle of the "spawn egg" of the Enchanting Table
         * @param r The RGBA Red value
         * @param g The RGBA Green value
         * @param b The RGBA Blue value
         * @param a The RGBA Transparency value
         * @param src The src of the Enchanting Table image
         * @param zIdx The image layer
         * @param create The spawn function from EntityManager
         * @param particleSpeed The speed of the enchantment particle
         * @param particleLife The life of the enchantment particle
         */
        constructor(x: number, y: number, width: number, height: number, rotAngle: number, r: number, g: number, b: number, a: number, src: string, zIdx: number, create:(e: Entity) => void, particleLife: number, particleSpeed: number){
                super(x, y, width, height, rotAngle, r, g, b, a, src, zIdx);
                this.create = create;
                this.particleLife = particleLife;
                this.particleSpeed = particleSpeed;
        }
        
        override spawn(): void {
                this.ETableSprites = AssetLoader.inst().get(`etable`) as [HTMLImageElement, ...HTMLImageElement[]];
                this.create(new ETable(this.x, this.y, this.ETableSprites[0], this.create, this.particleLife, this.particleSpeed));
        }

}