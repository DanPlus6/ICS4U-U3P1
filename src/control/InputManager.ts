import { RenderManager } from "../core/RenderManager.ts";

const bindings = {
        'mvU': ['ArrowUp', 'W', 'w'],
        'mvD': ['ArrowDown', 'S', 's'],
        'mvL': ['ArrowLeft', 'A', 'a'],
        'mvR': ['ArrowRight', 'D', 'd'],
        'clk': ['mousedown']
} as const;

export type IptAction = keyof typeof bindings;
const kState = new Map<string, boolean>();

/** turn on state on key press */
const kD = (e: KeyboardEvent) => kState.set(e.key, true);
/** turn off state on key release */
const kU = (e: KeyboardEvent) => kState.set(e.key, false);
/** clear key states */
const clr = () => kState.clear();
/** turn on state when mouse pressed */
const mD = () => kState.set('mousedown', true);
/** turn off state when mouse released */
const mU = () => kState.set('mouseup', false);

/** start listening for user input events */
export function attach() {
        window.addEventListener('blur',clr);

        document.addEventListener('keydown', kD);
        document.addEventListener('keyup', kU);
        RenderManager.inst().cv.addEventListener('mousedown', mD);
        RenderManager.inst().cv.addEventListener('mouseup', mU);
}

/** stop listening for user input events */
export function unattach() {
        window.addEventListener('blur',clr);

        document.removeEventListener('keydown', kD);
        document.removeEventListener('keyup', kU);
        RenderManager.inst().cv.removeEventListener('mousedown', mD);
        RenderManager.inst().cv.addEventListener('mouseup', mU);
}

/**
 * Check if a requested player action is active
 * @param act player action to query for
 * @returns `true` if a valid key for requested action is pressed else `false`
 */
export function isActive(act: IptAction): boolean {
        return bindings[act].some((k: string) => kState.get(k));
}
