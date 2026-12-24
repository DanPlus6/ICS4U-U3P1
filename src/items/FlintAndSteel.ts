import type { Entity } from "../entities/Entity.js";
import { SparkParticle } from "../entities/SparkParticle.js";
import { ToolItem } from "./ToolItem.js";
import { AssetLoader } from "../graphics/AssetLoader.js";

/** Class for the FlintAndSteel */
export class FlintAndSteel extends ToolItem{
        /** The render height of the FlintAndSteel */
        private static readonly RENDER_WIDTH: number = 1/34;
        /** The render width of the FlintAndSteel */
        private static readonly RENDER_HEIGHT: number = 1/20;
        /** The emission interval for the sparks */
        private _emitInterval: number = 10;
        /** The velocity of how fast the object is being shot */
        private velocity: number;
        /** Sprites for the sparks */
        private sparkSprites: [HTMLImageElement, ...HTMLImageElement[]];
        /** How long the sparks exist for */
        private sparkLife: number;
        /** The spawn function from the EntityManager */
        private spawn: (e: Entity) => void;
        /** The current cooldown for the FlintAndSteel */
        private currentCD: number = 0;
        /** If the FlintAndSteel is ready to emit a particle */
        private emissionReady: boolean = false;

        /**
         * Creates the FlintAndSteel
         * @param x The x coordinate
         * @param y The y coordinate
         * @param height The height of the object
         * @param width The width of the object
         * @param rotAngle The rotation angle of the object - in Radians
         * @param R The RGB Red value
         * @param G The RGB Green value
         * @param B The RGB Blue value
         * @param A The RGB Transparency value
         * @param src The image file
         * @param zIdx The image layer
         * @param Velocity The speed of the particle
         * @param sparkLife How long the spark exists
         * @param sparkSprites The sprites for the Sprites
         * @param spawn The spawn function from EntityManager
         */
        constructor(x: number, y: number, height: number, width: number, rotAngle: number,
        R: number = 255, G: number = 255, B: number = 255, A: number = 255, src: string, zIdx: number, velocity: number, sparkLife: number, spawn: (e: Entity) => void){
                super(x, y, width, height, rotAngle, R, G, B, A, src, zIdx);
                this.enchanted = false;
                this.velocity = velocity;
                this.sparkLife = sparkLife;
                this.spawn = spawn;
        }
        /** Gets the emission Interval */
        public get emitInterval(): number{
                return this._emitInterval;
        }
        /** Updates when the object position */
        override update(): void {
                super.drag();
                if (this.currentCD == this._emitInterval){
                        this.emissionReady = true;
                }
                else {
                        this.currentCD++;
                }
        }
        /** Creates the sparks particle */
        emitSpark(): void{
                if (this.emissionReady){
                        this.sparkSprites = AssetLoader.inst().get("spark") as [HTMLImageElement, ...HTMLImageElement[]];
                        this.spawn(new SparkParticle(this.x + this.width/2, this.y + this.height/2, this.velocity, this.sparkLife, this.sparkSprites, this.rzIdx - 1));
                        this.emissionReady = false;
                        this.currentCD = 0;
                }
        }
        /** Enchant the FlintAndSteel */
        enchant(): void{
                if (this.enchanted){
                        return;
                }
                this.enchanted = true;
                this._rcG = 100;
                this._emitInterval = 5;
                this.velocity += 5;
        }
        /** Check for interactions between the EnchantTable and the FlintAndSteel */
        interact(o: object): void{
                //Check if the object that is being interacted is the EnchantTable
                if ("canEnchant" in o && o.canEnchant == true){
                        this.enchant();
                        return;
                }
        }
}