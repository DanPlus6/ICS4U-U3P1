// original plan was for this to be an abstract class for renderable game elements
// (invisible game objects such as triggers, spawners etc don't need to render)
// (NOTE: this low-level blueprint exists instead of everything extending Sprite b/c renderable elements such
// as particles, text, UI elements)

// HOWERVER, can only inherit one class; most entities like ESteak, ECampfire should be inheriting Entity
// but some Entity objects don't need to be renderable (i.e interaction zones, barriers)
// and no, we can't just keep Renderable as an interface b/c we need control access to (protected/private)
// attributes
// possible solutions but im indecisive:
// 1. RenderableEntity abstract class b/c need for protected (private) attributes
// 2. move Renderable's protected attributes Entity and create a new class for non-rendering "entities"
// 3. Make the currently protected/private attributes public

export interface Renderable {
        /** render-layer x coordinate */
        protected _rx: number;
        /** render-layer y coordinate */
        protected _ry: number;
        /** render-layer rotation angle */
        protected _rt: number = 0;
        /** render priority of a renderable game element, similar to z-index in CSS */
        public readonly zIdx: number;

        constructor(rx: number, ry: number, zIdx: number) {
                this._rx = rx;
                this._ry = ry;
                this.zIdx = zIdx;
        }

        /** render the game element */
        public abstract render(): void;
}
