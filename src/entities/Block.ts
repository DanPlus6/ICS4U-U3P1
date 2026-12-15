import { Entity } from "./Entity.js";

export abstract class Block extends Entity {
        public get blocksSmoke(): boolean { return false;}
}