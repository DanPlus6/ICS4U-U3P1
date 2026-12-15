import { Entity } from "./Entity.js";

export abstract class Block extends Entity {
        /** Indicates whether this Block obstructs Smoke. */
        public get blocksSmoke(): boolean {return false;}
}