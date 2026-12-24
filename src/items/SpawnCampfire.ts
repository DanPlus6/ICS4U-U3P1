import { SpawnItem } from "./SpawnItem.js";
import { Campfire } from "../entities/Campfire.js";
import type { Entity } from "../entities/Entity.js";
import { AssetLoader } from "../graphics/AssetLoader.js";

export class SpawnCampfire extends SpawnItem {
	private addEntity: (e: Entity) => void;

	constructor(x: number, y: number, width: number, height: number, rotAngle: number, r: number, g: number, b: number, a: number, src: string, zIdx: number, addEntity: (e: Entity) => void) {
		super(x, y, width, height, rotAngle, r, g, b, a, src, zIdx);
		this.addEntity = addEntity;
	}

	public spawn(x: number, y: number): void {
		const loader = AssetLoader.inst();
		const inactiveImage = loader.get("campfire")[0]!;
		const flameImages = loader.get("campfire_flame");

		this.addEntity(new Campfire(x, y, 0, inactiveImage, flameImages, this.addEntity));
	}
}