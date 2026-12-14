import { RenderManager } from "../core/RenderManager.ts";

// ================ Access ================
const bindings = {
        'mvU': ['ArrowUp', 'W', 'w'],
        'mvD': ['ArrowDown', 'S', 's'],
        'mvL': ['ArrowLeft', 'A', 'a'],
        'mvR': ['ArrowRight', 'D', 'd'],
        'clk': ['mousedown']
} as const;

/** types of user input actions */
export type IptAction = keyof typeof bindings;
/** states of keyboard buttons */
const kState = new Map<string, boolean>();

/** mouse pageX (relative to `document`) location */
export let mouseX: number;
/** mouse pageY (relative to `document`) location */
export let mouseY: number;

/**
 * Check if a requested player action is active
 * @param act player action to query for
 * @returns `true` if a valid key for requested action is pressed else `false`
 */
export function isActionActive(act: IptAction): boolean {
        return bindings[act].some((k: string) => kState.get(k));
}
/** get mouse pageX location */
export const getMouseX = (): number => mouseX;
/** get mouse pageY location */
export const getMouseY = (): number => mouseY;


// ================ Hooks ================
/** turn on state on key press */
const kD = (e: KeyboardEvent) => kState.set(e.key, true);
/** turn off state on key release */
const kU = (e: KeyboardEvent) => kState.set(e.key, false);
/** clear key states */
const clr = () => kState.clear();
/** update mouse location relative to whole `document` */
const mPos = (e: MouseEvent) => { mouseX = e.pageX; mouseY = e.pageY; }
/** turn on state when mouse pressed */
const mD = () => kState.set('mousedown', true);
/** turn off state when mouse released */
const mU = () => kState.set('mousedown', false);

/** start listening for user input events */
export function attach() {
        window.addEventListener('blur',clr);

        document.addEventListener('keydown', kD);
        document.addEventListener('keyup', kU);

        RenderManager.inst().cv.addEventListener('mousedown', mD);
        RenderManager.inst().cv.addEventListener('mouseup', mU);
        document.addEventListener('mousemove', mPos);
        document.addEventListener('mouseenter', mPos);
        document.addEventListener('mouseleave', mPos);
}

/** stop listening for user input events */
export function unattach() {
        window.addEventListener('blur',clr);

        document.removeEventListener('keydown', kD);
        document.removeEventListener('keyup', kU);

        RenderManager.inst().cv.removeEventListener('mousedown', mD);
        RenderManager.inst().cv.addEventListener('mouseup', mU);
        document.removeEventListener('mousemove', mPos);
        document.removeEventListener('mouseleave', mPos);
        document.removeEventListener('mouseenter', mPos);
}
