// TODO: finish SpawnCampfire

import { SpawnItem, type SpawnItemProps } from './SpawnItem.ts';
import { Campfire, type CampfireProps } from '../entities/Campfire.ts';
import { addEntity } from '../core/Registry.ts';
import * as AssetLoader from '../graphics/AssetLoader.ts';
import * as EntityManager from '../core/EntityManager.ts';

export interface SpawnCampfireProps extends SpawnItemProps {
	// finish later
}

export class SpawnCampfire<Campfire, CampfireProps> extends SpawnItem<Campfire, CampfireProps>  {
	protected spawnType: Campfire;
	protected spawnProps: CampfireProps;
	
	constructor(props: SpawnCampfireProps) {
		super(props);
	}

	// /** Places a Campfire where the item was dropped. */
	// protected spawn(): void {
	// 	const loader = AssetLoader.inst();
	// 	const inactiveImage = loader.get('campfire')[0]!;
	// 	const flameImages = loader.get('campfire_flame');

	// 	addEntity(new Campfire({x: this.rx, y: this.ry, speed: 0, inactiveImage, flameImages}));
	// }

        // /** stop dragging */
        // public release(): void {
        //         EntityManager.spawnEntity(
        //                 Campfire.constructor(),
        //                 { rx: this._rx, ry: this._ry, FOOD_CONFIG.CAMPFIRE_SPRITE_SRC }
        //         );
        // }
}
