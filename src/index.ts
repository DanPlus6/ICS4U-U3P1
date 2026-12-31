import { CONFIG as CF } from './MGR_CFG.ts';
import * as GameLoop from './core/GameLoop.ts';
import * as RenderManager from './core/RenderManager.ts';
import * as EntityManager from './core/EntityManager.ts';
import * as SpatialGrid from './core/SpatialGrid.ts';

/** page onload callback; synchronously/orderly initialize the managers */
function init() {
        GameLoop.init();
        EntityManager.init();
        SpatialGrid.init();
        RenderManager.init();
}
document.addEventListener('DOMContentLoaded', init);
