import type { Menu } from 'electron';

export {};

declare global {
  interface Window {
    core: BitterCore;
  }

  interface BitterCore {
    win: BitterCoreWindow;
  }

  interface BitterCoreWindow {
    getMenuContent: () => Promise<Menu>;
  }
}
