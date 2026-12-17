import { ToolItem } from "./ToolItem";

/** Class for the FlintAndSteel */
export class FlintAndSteel extends ToolItem{
        /** The render height of the FlintAndSteel */
        private static readonly RENDER_WIDTH: number = 1/17;
        /** The render width of the FlintAndSteel */
        private static readonly RENDER_HEIGHT: number = 3/16;
        /** Check if the FlintAndSteel is currently enchanted */
        /** The emission interval for the sparks */
        private _emitInterval: number = 10;

        /** Creates the FlintAndSteel */
        constructor(x: number, y: number, height: number, width: number, rotAngle: number, R: number = 255, G: number = 255, B: number = 255, A: number = 255, src: string, zIdx: number){
                super(x, y, width, height, rotAngle, R, G, B, A, src, zIdx);
                this.enchanted = false;
        }
        /** Gets the emission Interval */
        public get emitInterval(): number{
                return this._emitInterval;
        }
        /** Updates when the object position */
        override update(): void {
                super.drag();
        }
        /** Creates the sparks particle */
        emitSpark(): void{
                //Talk with the Spark Particle Class to create the sparks
        }
        /** Enchant the FlintAndSteel */
        enchant(): void{
                if (this.enchanted){
                    return;
                }
                this.enchanted = true;
                this._rcG = 100;
                this._emitInterval = 5;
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