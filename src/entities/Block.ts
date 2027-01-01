import { RenEntity, type RenEntityProps } from "./RenEntity.ts";

/** properties to construct Block object */
export interface BlockProps extends RenEntityProps {
        // empty for now; kept for consistency and later use
}

export abstract class Block extends RenEntity {
        /** Indicates whether this Block obstructs Smoke. */
        public get blocksSmoke(): boolean { return true; }
}
