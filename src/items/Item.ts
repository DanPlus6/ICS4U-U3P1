import { RenderableElement } from '../graphics/RenderableElement.ts';
import { type RenElemProps } from '../graphics/RenderableElement.ts';
import type { Draggable } from '../control/Draggable.ts';
import type { Updateable } from '../core/Updateable.ts';

export interface ItemProps extends RenElemProps {}

/** 
 * an 'Item' is any item in the inventory sidear that can be dragged by the user 
 * for various usages, including spawning entities, placing blocks, or interacting
 * with certain blocks, entities or the simulation world itself using tools
 */
export abstract class Item extends RenderableElement implements Draggable, Updateable {
        /** item dragging status */
        protected _isDrag: boolean = false;

        constructor(props: ItemProps) {
                super(props);
        }

        /** per tick callback for updating game element */
        update(): void {
                this.updateDrag();
        }

        abstract startDrag(): void;
        abstract stopDrag(): void;

        /** update the item based on dragging (status) */
        protected abstract updateDrag(): void;
}

