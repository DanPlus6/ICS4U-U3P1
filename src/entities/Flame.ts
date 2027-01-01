// TODO: unsure whether to keep this
// may be able to simplify campfire by simplfy providing two hitboxes and complicating the collision detection a bit
// TODO: complete Campfire (and Flame)

import { RenEntity } from './RenEntity.ts';
import type { SpriteElement } from '../graphics/SpriteElement.ts';

/** Represents the interaction and visual region of a Campfire's flame. */
export class Flame extends RenEntity {
        private static readonly RENDER_WIDTH: number = 1 / 20;
        private static readonly RENDER_HEIGHT: number = 1 / 15;

        private readonly sprites: [SpriteElement, ...SpriteElement[]];
        private frame: number;
        private lit: boolean;

        /**
         * Creates a Flame Entity.
         * @param x initial simulation horizontal coordinate.
         * @param y initial simulation vertical coordinate.
         * @param sprites available flame animation sprites.
         * @param zIdx rendering priority.
         */
        constructor(x: number, y: number, sprites: [SpriteElement, ...SpriteElement[]], zIdx: number) {
                super(x, y, 0, Flame.RENDER_WIDTH, Flame.RENDER_HEIGHT, zIdx);

                this.sprites = [sprites[0], ...sprites.slice(1)];
                this.frame = 0;
                this.lit = false;
        }

        /** Gets the sprite for the current animation frame. */
        public override get sprite(): SpriteElement { return this.sprites[this.frame] ?? this.sprites[0]; }

        /** Gets the visibility state of the Flame. */
        public override get visibility(): boolean { return this.lit; }

        /**
         * Changes whether the Flame is burning.
         * @param lit whether the Campfire is ignited.
         */
        public setLit(lit: boolean): void {
                this.lit = lit;
        }

        /**
         * Updates the Flame's position to follow its Campfire.
         * @param x new simulation horizontal coordinate.
         * @param y new simulation vertical coordinate.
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

        /** Advances to the next animation frame. */
        public advanceFrame(): void {
                this.frame = (this.frame + 1) % this.sprites.length;
        }

        /** Resets the animation to its first frame. */
        public resetAnimation(): void {
                this.frame = 0;
        }

}
