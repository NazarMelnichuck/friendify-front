import { StateCreator } from "zustand"

/**
 * Immer state slice creator type
 * Zustand documentation https://zustand.docs.pmnd.rs/guides/typescript#slices-pattern
 * Take from https://github.com/pmndrs/zustand/discussions/1796#discussioncomment-5826280
 * @Generic TRoot - State type
 * @Generic TSlice - Slice type
 */
export type ImmerSliceCreator<TRoot, TSlice> = StateCreator<
	TRoot,
	[["zustand/immer", never]],
	[],
	TSlice
>;