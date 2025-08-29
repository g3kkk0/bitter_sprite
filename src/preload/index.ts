import { contextBridge } from 'electron';

// Custom APIs for renderer
const core = {};

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('core', core);
  } catch (error) {
    console.error(error);
  }
}
