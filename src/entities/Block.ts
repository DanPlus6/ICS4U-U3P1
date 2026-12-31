import { RenEntity } from "./RenEntity.ts";

export abstract class Block extends RenEntity {
        /** Indicates whether this Block obstructs Smoke. */
        public get blocksSmoke(): boolean { return true; }
}
