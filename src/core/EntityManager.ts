import { Entity } from "../entities/Entity.js";
import { SpatialGrid } from "./SpatialGrid.js";

// class (could be singleton) for managing entity pooling (spawning entities, sending dead to limbo, reusing dead)
export class EntityManager{
        /** The current entity count */
        private entCount: number = 0;
        /** All active entities */
        private active: Entity[] = [];
        /** Spawn an Entity in the Spatial Grid */
        public spawnEntity(e: Entity, grid: SpatialGrid): void{
                this.active.push(e);
                grid.insert(e);
                this.entCount++;
        }
        /** Remove an Entity in the Spatial Grid */
        public remove(e: Entity, grid: SpatialGrid): void{
                for (let i = 0; i < this.active.length; i++){
                        if (e == this.active[i]){
                                grid.remove(e);
                                this.active.splice(i, 1);
                                this.entCount--;
                                return;
                        }
                }
        }
        /** Clear all Entities in the Spatial Grid */
        public clear(grid: SpatialGrid): void{
                for (let i = this.active.length - 1; i >= 0; i--){
                        grid.remove(this.active[i]!);
                        this.active.pop();
                        this.entCount--;
                }
        }
}