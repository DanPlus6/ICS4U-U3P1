import { addEntity } from "../core/Registry.js";
import { RenderManager } from "../core/RenderManager.js";
import { ETable } from "../entities/ETable.js";
import { AssetLoader } from "../graphics/AssetLoader.js";
import { SpawnItem } from "./SpawnItem.js";

/** Class to spawn the Enchantment Table */
export class SpawnETable extends SpawnItem{
        /** The render width of the ETable in ratios of viewport */
        private static readonly RENDER_WIDTH = 1/20;
        /** The render height of the ETable in ratios of viewport */
        private static readonly RENDER_HEIGHT = 1/30;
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
         * @param particleSpeed The speed of the enchantment particle
         * @param particleLife The life of the enchantment particle
         */
        constructor(x: number, y: number, rotAngle: number, r: number, g: number, b: number, a: number, src: string, zIdx: number, particleLife: number, particleSpeed: number){
                const { cvh, cvw } = RenderManager.inst();
                super(x, y, SpawnETable.RENDER_WIDTH * cvw, SpawnETable.RENDER_HEIGHT * cvh, rotAngle, r, g, b, a, src, zIdx);
                this.particleLife = particleLife;
                this.particleSpeed = particleSpeed;
        }
        
        override spawn(): void {
                this.ETableSprites = AssetLoader.inst().get(`etable`) as [HTMLImageElement, ...HTMLImageElement[]];
                addEntity(new ETable(this.x, this.y, this.ETableSprites[0], this.particleLife, this.particleSpeed));
        }

}