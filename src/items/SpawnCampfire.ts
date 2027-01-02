import { SpawnItem, type SpawnItemProps } from './SpawnItem.ts';
import { Campfire, type CampfireProps } from '../entities/Campfire.ts';
import { addEntity } from '../core/Registry.ts';
import { mouseToSim } from '../control/MouseToSim.ts';
import * as AssetLoader from '../graphics/AssetLoader.ts';
import { REN_CFG } from '../graphics/REN_CFG.ts';

/** Inventory item that places a Campfire where it is dropped. */
export class SpawnCampfire extends SpawnItem<Campfire, CampfireProps> {
        // required by SpawnItem; unused because spawn() is overridden
        protected spawnType!: Campfire;
        protected spawnProps!: CampfireProps;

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

                addEntity(Campfire, {
                        x: m.x, y: m.y, rx: m.x, ry: m.y,
                        w: 1 / 20, h: 1 / 10,
                        rzIdx: REN_CFG.BLOCK_Z_INDEX,
                        inactiveImage: AssetLoader.getAsset('block/Campfire')[0]!,
                        flameImages: AssetLoader.getAsset('block/CampfireFlame')
                });
        }
}