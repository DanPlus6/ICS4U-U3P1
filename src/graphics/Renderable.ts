/** Defines the contract for objects that can be rendered. */
export interface Renderable {
        /** Render priority of a renderable game element. */
        readonly zIdx: number;

        /** Renders the game element. */
        render(): void;
}
