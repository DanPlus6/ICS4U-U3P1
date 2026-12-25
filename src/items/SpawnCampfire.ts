import { SpawnItem } from "./SpawnItem.js";
import { Campfire } from "../entities/Campfire.js";
import { addEntity } from "../entities/addEntity.js";
import { AssetLoader } from "../graphics/AssetLoader.js";
import type { SpawnArgs } from "./SpawnArgs.js";

export class SpawnCampfire extends SpawnItem {
	constructor({ x, y, width, height, rotAngle, r, g, b, a, src, zIdx }: SpawnArgs) {
		super(x, y, width, height, rotAngle, r, g, b, a, src, zIdx);
	}

	/** Places a Campfire where the item was dropped. */
	public spawn(): void {
		const loader = AssetLoader.inst();
		const inactiveImage = loader.get("campfire")[0]!;
		const flameImages = loader.get("campfire_flame");

		addEntity(new Campfire({x: this.rx, y: this.ry, speed: 0, inactiveImage, flameImages}));
	}
}