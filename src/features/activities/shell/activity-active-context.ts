import { createContext, useContext } from "react";

/**
 * Whether the surrounding activity is the one on screen. Activities listen for
 * keyboard shortcuts on `window`; the lesson player keeps visited steps mounted
 * (hidden), so only the active step may react. Defaults to true (practice pages).
 */
export const ActivityActiveContext = createContext(true);

export const useIsActivityActive = () => useContext(ActivityActiveContext);
