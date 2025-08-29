import { createRoot } from "react-dom/client";
import { BtnSwitchTrayIcon } from "./components";

const root = createRoot(document.body);
root.render(<App />);

function App() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <button
        type="button"
        onClick={() => {
          window.electronAPI.exit();
        }}
      >
        Exit
      </button>
      {/* <BtnSwitchTrayIcon /> */}
    </div>
  );
}
