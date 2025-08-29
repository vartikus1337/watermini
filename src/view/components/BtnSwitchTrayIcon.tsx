export const BtnSwitchTrayIcon = () => {
  const switchIcon = () => {
    window.electronAPI.switchTray();
  };
  return <button onClick={() => switchIcon()}>Поменять иконку</button>;
};
