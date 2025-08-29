import { is } from '@electron-toolkit/utils';
import { ipcMain, Menu } from 'electron';
import { MicaBrowserWindow } from 'mica-electron';
import path from 'path';

class BitterSpriteWindow extends MicaBrowserWindow {
  private _menudata: Menu | null = null;

  public constructor() {
    super({
      title: 'Bitter Sprite',

      width: 1200,
      height: 750,
      show: false,
      webPreferences: {
        preload: path.join(__dirname, '../preload/index.js'),
        sandbox: false,
        contextIsolation: true
      }
    });

    if (process.platform == 'win32') {
      this.setMicaEffect();
    } else if (process.platform == 'darwin') {
      this.setVibrancy('under-window');
    }

    this.setMenuBarVisibility(false);

    this.once('ready-to-show', () => {
      this.show();
    });

    if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
      this.loadURL(process.env['ELECTRON_RENDERER_URL']);
    } else {
      this.loadFile(path.join(__dirname, '../renderer/index.html'));
    }

    this.initIPC();
  }

  public getMenu(): Menu | null {
    return this._menudata;
  }

  public override setMenu(menu: Menu | null): void {
    this._menudata = menu;
    super.setMenu(menu);
  }

  protected initIPC(): void {
    ipcMain.handle('core.window', (_, args) => {
      if (args[0] === 'get-menu-content') {
        console.log(this.getMenu()?.items ?? []);
        return this.getMenu()?.items ?? [];
      }

      return 0;
    });
  }
}

export default BitterSpriteWindow;
