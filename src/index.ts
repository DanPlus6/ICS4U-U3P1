import { CONFIG as CF } from './CONFIG.ts';
import { Canvas } from './core/Canvas';
import { InputManager } from './control/InputManager';

/** game canvas */
const cv = Canvas.inst(CF.CANVAS_ID);

const IptMgr = InputManager.inst();


