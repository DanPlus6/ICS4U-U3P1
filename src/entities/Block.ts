import { RenderableEntity } from "./RenderableEntity.js";

export abstract class Block extends RenderableEntity {
        /** Indicates whether this Block obstructs Smoke. */
        public get blocksSmoke(): boolean { return true; }

        constructor() {
                
        }
}
