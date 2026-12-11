import { CONFIG as CF } from './CONFIG.ts';
import { RenderManager } from './core/RenderManager.ts';
import { InputManager } from './control/InputListener.ts';

/** game canvas */
const rendrMgr = RenderManager.inst(CF.CANVAS_ID);

const IptMgr = InputManager.inst();


