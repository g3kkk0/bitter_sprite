import { ipcRenderer } from 'electron';

export default <BitterCoreWindow>{
  getMenuContent: async () => {
    console.log('test');
    return await ipcRenderer.invoke('core.window', ['get-menu-content']);
  }
};
