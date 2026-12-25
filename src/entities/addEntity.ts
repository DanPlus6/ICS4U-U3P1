import type { Entity } from "./Entity.js";
import { EntityManager } from "../core/EntityManager.js";
import { SpatialGrid } from "../core/SpatialGrid.js";

/** Registers a new Entity with the game. */
export function addEntity(e: Entity): void {
	EntityManager.inst.spawnEntity(e, SpatialGrid.inst);
}