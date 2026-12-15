import { RenderableEntity } from "./RenderableEntity.js";
import type { Sprite } from "../graphics/Sprite.js";

/** Represents the interaction and visual region of a Campfire's flame. */
export class Flame extends RenderableEntity {
        private static readonly RENDER_WIDTH: number = 1 / 20;
        private static readonly RENDER_HEIGHT: number = 1 / 15;

        private sprites: [Sprite, ...Sprite[]];
        private frame: number;
        private lit: boolean;

        /**
         * Creates a Flame Entity.
         * @param x initial real-space horizontal coordinate.
         * @param y initial real-space vertical coordinate.
         * @param sprites available flame animation sprites.
         * @param zIdx rendering priority.
         */
        constructor(x: number, y: number, sprites: [Sprite, ...Sprite[]], zIdx: number) {
                super(x, y, 0, Flame.RENDER_WIDTH, Flame.RENDER_HEIGHT, zIdx);

                this.sprites = [...sprites];
                this.frame = 0;
                this.lit = false;
        }

        /** Gets the sprite for the current animation frame. */
        public override get sprite(): Sprite {
                return this.sprites[this.frame] ?? this.sprites[0];
        }

        /** Gets the boolean value for whether the Flame can interact with Food. */
        public get canCookFood(): boolean {
                return this.lit;
        }

        /** Gets the visibility state of the Flame. */

        /**
         * Updates the current animation frame.
         * @param frame the new animation frame.
         */
        public setFrame(frame: number): void {
                if (frame < 0 || frame >= this.sprites.length) {
                        console.error("Invalid Flame animation frame.");
                        return;
                }

                this.frame = frame;
        }

        /**
         * Changes whether the Flame is burning.
         * @param lit whether the Campfire is ignited.
         */
        public setLit(lit: boolean): void {
                this.lit = lit;
        }

        /**
         * Updates the Flame's position to follow its Campfire.
         * @param x new real-space horizontal coordinate.
         * @param y new real-space vertical coordinate.
         */
        public setPosition(x: number, y: number): void {
                this._x = x;
                this._y = y;

                this._dstX = x;
                this._dstY = y;

                this.syncRenderPosition();
        }

        /** Prevents the Flame from being moved independently. */
        public override drag(_x: number, _y: number): void {
                // Flame position is controlled by its Campfire.
        }

        /**
         * Updates the Flame.
         * Animation timing is managed by Campfire.
         */
        public override update(): void {
                // Campfire controls Flame animation.
        }

        /**
         * Handles interactions with other simulation objects.
         * @param _o the object interacting with Flame.
         */
        public override interact(_o: object): void {
                // Steak handles its own cooking progression.
        }

}