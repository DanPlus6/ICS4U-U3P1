// =====================================================================
// Loads every asset (at game start), so game is not bottlenecked by assets loadtime while playing;
// this should only be ran ONCE at game setup/startup stage
// TODO: implement caching? sure when we have time
//
// Refer to FILE_CONVETIONS.md for more info
// Since assets are organized (unstrictly, meaning some low level parents are skipped) based on
// inheritance, every class is expected to provide a path base for its children.
// Dev should run helper script during build time to dynamically add assets paths
// to a list; these will be loaded before game start.
// =====================================================================


import { ASSET_PATHS } from './ASSET_PATHS';
import { REN_CFG as CFG, REN_CFG } from './REN_CFG';

/** type for sprite assets */
export type Sprite = HTMLImageElement | SVGImageElement | ImageBitmap |
        HTMLCanvasElement | OffscreenCanvas | HTMLVideoElement | VideoFrame;
/** type for audio assets */
export type Audio = HTMLAudioElement;
/** type for video assets */
export type Video = HTMLVideoElement;
/** umbrella type for all asset types */
export type Asset = Sprite | Audio | Video;

/** store loaded assets, mapped by path */
let assets: Map<string, Asset>;

/** asset loader initialization state (all assets loaded) */
export let loaded = false;
/** get asset loading progress as decimal (0.0-1.0) */
export function progress(): number { return numLoaded / ASSET_PATHS.length };
/** number of assets finished loading */
let numLoaded = 0;

/** preload all assets */
export async function loadAll(): Promise<void> {
        if (loaded) return;

        assets = new Map<string, Asset>();

        let tasks = new Array<Promise<void>>();
        ASSET_PATHS.forEach((p) => tasks.push(loadAsset(p)));

        await Promise.all(tasks).then(() => loaded = true);
}

/**
 * Get a sprite asset by id
 * @param id asset id; this is the path to the asset
 * @returns requested sprite
 */
export function getAsset(p: string): Asset {
        if (!loaded) console.warn(
                `AssetLoader.get(): called but total asset preloading unfinished`
                + `, attempting to continue as the requested specific asset may be loaded`
        );
        
        const res: Asset = assets.get(id) ?? {} as typeof assetType(id);

        return res;
}

type TypeofAsset<T extends 'sprite', 'audio', 'video'>(p: string): T {
        if (
                p.startsWith(REN_CFG.IMG_ASSET_PREFIX) 
                || REN_CFG.IMG_ASSET_EXTENSIONS.some((e) => p.endsWith(e))
        ) {
                return ;
        }
}

async function loadAsset(): Promise<Asset> | Promise<null> {

}



/** loads sprite asset by path */
async function loadImg(path: string): Promise<Asset> {
        // validate the whole manifest first so every config mistake is reported at once
        let valid = true;
        for (const [name, count] of Object.entries(manifest)) {
                if (!Number.isInteger(count) || count < 1) {
                        console.error(`AssetLoader.loadAll(): "${name}" needs a sprite count that is an integer >= 1 (got ${count}).`);
                        valid = false;
                        continue;
                }

                for (let i = 0; i < count; i++) jobs.push({ name, i, src: `${root}/${name}/${name}_${i}.${ext}` });
        }

        if (!valid) {
                return false;
        }

        // allocate every set up front so each image lands at its own index regardless of finish order
        const staged = new Map<string, HTMLImageElement[]>();
        for (const [name, count] of Object.entries(manifest)) staged.set(name, new Array<HTMLImageElement>(count));

        let loaded = 0;
        const results = await Promise.allSettled(jobs.map(async (job) => {
                const img: HTMLImageElement = new Image();
                img.src = job.src;
                await img.decode(); // resolves once loaded AND decoded; rejects if the file is missing/corrupt

                staged.get(job.name)![job.i] = img;
                onProgress?.(++loaded, jobs.length);
        }));

        const failed: string[] = jobs.filter((_, k) => results[k]!.status === "rejected").map(j => j.src);
        if (failed.length > 0) {
                console.error(`AssetLoader.loadAll(): ${failed.length} sprite(s) failed to load:\n${failed.join("\n")}`);
                lock = null; // allow a retry
                return false;
        }

        sprites = staged;
        lock = false;
        return true;
}
