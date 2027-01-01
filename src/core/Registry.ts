// TODO: create middleman managers for spawning everything
// TODO: merge Register with EntityManager
// NOTE: for everything might be god class, even if a manager; maybe split into two registers for render and sim layers

/**
 * Central place for registering game elements with the managers, so that
 * game elements don't need to know which managers exist.
 */
import type { Entity } from "../entities/Entity.js";
import { EntityManager } from "./EntityManager.js";

/** Registers a new Entity with the game. */
export function addEntity(e: Entity): void {
	EntityManager.instance.spawnEntity(e);
}

/** Removes an Entity from the game. */
export function removeEntity(e: Entity): void {
	EntityManager.instance.remove(e);
}
