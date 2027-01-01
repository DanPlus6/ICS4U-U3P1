import { RenderableElement, type RenElemProps } from '../graphics/RenderableElement.ts';
import type { Updateable } from '../core/Updateable.ts';
import type { Draggable } from '../control/Draggable.ts';
import { mouseX, mouseY } from '../control/InputManager.ts';

/** properties to constructor Item object */
export interface ItemProps extends RenElemProps {
        /** initial x coord while in inventory */
        ogX: number;
        /** initial y coord while in inventory */
        ogY: number;
}

/** 
 * an 'Item' is any item in the inventory sidear that can be dragged by the user 
 * for various usages, including spawning entities, placing blocks, or interacting
 * with certain blocks, entities or the simulation world itself using tools
 */
export abstract class Item extends RenderableElement implements Draggable {
        /** initial x coord while in inventory */
        protected _ogX: number;
        /** initial y coord while in inventory */
        protected _ogY: number;
        
        /** item dragging status */
        protected _isDrag: boolean = false;

        constructor(props: ItemProps) {
                super(props);

                this._ogX = props.ogX;
                this._ogY = props.ogY;
        }

        /** item dragging status */
        public get isDrag(): boolean { return this._isDrag; }

        /** game element update callback */
        public update(): void {
                this.updateDrag();
        }

        /** callback for starting drag */
        public startDrag(): void { this._isDrag = true; };

        /** callback for stopping drag */
        public stopDrag(): void {
                this._isDrag = false;
                this._rx = this._ogX;
                this._ry = this._ogY;
        };

        /** 
         * update the item based on dragging status
         * (usually only involves syncing position to that of mouse)
         */
        protected updateDrag(): void {
                this._rx = mouseX;
                this._ry = mouseY;
        };
}

