import * as AssetLoader from './graphics/AssetLoader.ts';
import * as GameLoop from './core/GameLoop.ts';
import * as RenderManager from './core/RenderManager.ts';
import * as EntityManager from './core/EntityManager.ts';
import * as SpatialGrid from './core/SpatialGrid.ts';

/** page onload callback; synchronously/orderly initialize the managers */
function init() {
        // TODO: to make sure game is only ran after everything necessary initialized, and because await

        AssetLoader.loadAll();
        GameLoop.init();
        EntityManager.init();
        SpatialGrid.init();
        RenderManager.init();
}
document.addEventListener('DOMContentLoaded', init);
