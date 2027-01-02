import { SpawnItem, type SpawnItemProps } from './SpawnItem.ts';
import { Steak, type SteakProps } from '../entities/Steak.ts';
import { addEntity } from '../core/Registry.ts';
import { mouseToSim } from '../control/MouseToSim.ts';
import * as AssetLoader from '../graphics/AssetLoader.ts';
import { REN_CFG } from '../graphics/REN_CFG.ts';

/** Inventory item that places a Steak where it is dropped. */
export class SpawnSteak extends SpawnItem<Steak, SteakProps>{
        // required by SpawnItem; unused because spawn() is overridden
        protected spawnType!: Steak;
        protected spawnProps!: SteakProps;

        constructor(props: SpawnItemProps) {
                super(props);
        }

        public override stopDrag(): void {
                this.spawn();
                super.stopDrag();
        }

        protected override spawn(): void {
                const m = mouseToSim();
                if (!m) return;

                addEntity(Steak, {
                        x: m.x, y: m.y, rx: m.x, ry: m.y,
                        w: 1 / 20, h: 1 / 10,
                        rzIdx: REN_CFG.FOOD_Z_INDEX,
                        images: AssetLoader.getAsset('food/Steak')
                });
        }
}