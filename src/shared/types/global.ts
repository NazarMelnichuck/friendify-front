import { StateCreator } from "zustand"

/**
 * Immer state creator type
 * Zustand documentation https://zustand.docs.pmnd.rs/guides/typescript#slices-pattern
 * Take from https://github.com/pmndrs/zustand/discussions/1796#discussioncomment-5826280
 * @Generic T - State type
 */
// export type ImmerStateCreator<T> = StateCreator<
// 	T,
// 	[["zustand/immer", never], never],
// 	[],
// 	T
// >;
export type ImmerStateCreator<T> = (set: (fn: (state: T) => void) => void) => T;
