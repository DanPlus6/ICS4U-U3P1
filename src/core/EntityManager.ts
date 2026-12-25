import { Entity } from "../entities/Entity.js";
import { SpatialGrid } from "./SpatialGrid.js";

// class (could be singleton) for managing entity pooling (spawning entities, sending dead to limbo, reusing dead)
export class EntityManager{
        private static _instance: EntityManager;

        /** The current entity count */
        private entCount: number = 0;
        /** All active entities */
        private _active: Entity[] = [];
        /** The Spatial Grid, where all active objects are held */
        private grid: SpatialGrid = SpatialGrid.inst;

        /**
         * Creates the EntityManager
         */
        private constructor(){
                console.log(`Instance created for EntityManager`);
        }

        public static get instance(): EntityManager{
                if (!EntityManager._instance){
                        EntityManager._instance = new EntityManager();
                }
                return EntityManager._instance;
        }

        /** Gets all active Entities */
        public get active(): Entity[]{
                return this._active;
        }
        /**
         * Spawns an entity in the Spatial Grid
         * @param e The entity that is being spawned
         * @param grid The Spatial Grid for the Entity to be spawned in
        */
        public spawnEntity(e: Entity): void{
                this._active.push(e);
                this.grid.insert(e);
                this.entCount++;
        }
        /**
         * Removes an Entity in the Spatial Grid
         * @param e The Entity being removed
         * @param grid The Spatial Grid where the Entity is removed
         * @returns when the Entity is removed
         */
        public remove(e: Entity): void{
                for (let i = 0; i < this._active.length; i++){
                        if (e == this._active[i]){
                                this.grid.remove(e);
                                this._active.splice(i, 1);
                                this.entCount--;
                                return;
                        }
                }
        }
        /**
         * Removes all Entities in the Spatial Grid
         * @param grid The Spatial Grid where everything is being removed
         */
        public clear(): void{
                for (let i = this.active.length - 1; i >= 0; i--){
                        this.grid.remove(this.active[i]!);
                        this.active.pop();
                        this.entCount--;
                }
        }
}
