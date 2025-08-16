import React from "react";
import ReactDOM from "react-dom/client";
import "./output.css";
import { Timeline } from "./components/Timeline";
import timelineItems from "./timelineItems.js";
import Providers from "./providers/index.js";

function App() {
  return (
    <Providers>
      <div>
        <Timeline items={timelineItems} />
      </div>
    </Providers>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);