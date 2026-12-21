/**
 * Loads and stores images from the assets folder so Entities can look them up by name.
 * Single images are stored under a name; multi-frame objects (e.g. Steak's 9 cooking
 * stages, Campfire's flame frames) are stored as an ordered list of frames.
 */
export class AssetLoader {
	/** store singleton instance */
	private static _inst: AssetLoader;

	/** single images by name */
	private images: Map<string, HTMLImageElement>;
	/** ordered frames by name */
	private frames: Map<string, HTMLImageElement[]>;

	private constructor() {
		this.images = new Map<string, HTMLImageElement>();
		this.frames = new Map<string, HTMLImageElement[]>();
	}

	/** Gets "THE" instance of the AssetLoader singleton. */
	public static inst(): AssetLoader {
		if (!AssetLoader._inst) AssetLoader._inst = new AssetLoader();
		return AssetLoader._inst;
	}

	/**
	 * Loads a single image and stores it under a name.
	 * The image is stored immediately (so get() never misses); `complete` is false until it finishes loading.
	 * @param name the name to look the image up by.
	 * @param src path to the image file.
	 * @returns a promise that resolves once the image has loaded.
	 */
	public load(name: string, src: string): Promise<HTMLImageElement> {
		const img: HTMLImageElement = new Image();
		this.images.set(name, img);

		return new Promise<HTMLImageElement>((resolve, reject) => {
			img.onload = () => resolve(img);
			img.onerror = () => reject(console.error(`AssetLoader.load(): failed to load "${name}" from ${src}`));
			img.src = src;
		});
	}

	/**
	 * Loads an ordered set of frames (e.g. cooking stages or animation frames) under one name.
	 * @param name the name to look the frames up by.
	 * @param srcs paths to each frame, in order.
	 * @returns a promise that resolves once every frame has loaded.
	 */
	public async loadFrames(name: string, srcs: string[]): Promise<HTMLImageElement[]> {
		const imgs: HTMLImageElement[] = srcs.map(() => new Image());
		this.frames.set(name, imgs);

		await Promise.all(imgs.map((img, i) => new Promise<void>((resolve, reject) => {
			img.onload = () => resolve();
			img.onerror = () => reject(console.error(`AssetLoader.loadFrames(): failed to load "${name}" frame ${i} from ${srcs[i]}`));
			img.src = srcs[i]!;
		})));

		return imgs;
	}

	/**
	 * Gets a previously loaded single image.
	 * @param name the name it was loaded under.
	 * @returns the image, or an empty (nothing drawn) image if the name is unknown.
	 */
	public get(name: string): HTMLImageElement {
		const img: HTMLImageElement | undefined = this.images.get(name);
		if (!img) {
			console.error(`AssetLoader.get(): unknown image "${name}"`);
			return new Image();
		}
		return img;
	}

	/**
	 * Gets previously loaded frames.
	 * @param name the name they were loaded under.
	 * @returns the frames in order, or an empty array if the name is unknown.
	 */
	public getFrames(name: string): HTMLImageElement[] {
		const imgs: HTMLImageElement[] | undefined = this.frames.get(name);
		if (!imgs) {
			console.error(`AssetLoader.getFrames(): unknown frames "${name}"`);
			return [];
		}
		return imgs;
	}
}
