import { createRoot } from "react-dom/client";
import App from "./App";

// Importação do Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";

// Inicialização da aplicação React
createRoot(document.getElementById("root")!).render(
  <App />
);