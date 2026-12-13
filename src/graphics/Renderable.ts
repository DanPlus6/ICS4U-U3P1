// abstract class for renderable game elements
// (invisible game objects such as triggers, spawners etc don't need to render)
// (NOTE: this low-level blueprint exists instead of everything extending Sprite b/c renderable elements such
// as particles, text, UI elements)

export abstract class Renderable {
        /** x coordinate */
        rx: number;
        /** y coordinate */
        ry: number;
        /** rotation angle (theta) */
        rt: number;
        /** render priority of a renderable game element, similar to z-index in CSS */
        zIdx: number;

        /** render the game element */
        public abstract render(ctx: CanvasRenderingContext2D): void;
}
