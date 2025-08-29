import { electronApp, optimizer } from '@electron-toolkit/utils';
import { app } from 'electron';
import BitterSpriteWindow from './window';

app.whenReady().then(() => {
  electronApp.setAppUserModelId('xyz.bittersprite.app');

  app.on('browser-window-created', (_, win) => {
    optimizer.watchWindowShortcuts(win);
  });

  new BitterSpriteWindow();
});
