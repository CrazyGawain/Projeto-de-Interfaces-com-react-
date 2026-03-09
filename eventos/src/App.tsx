import { ThemeProvider } from "./context/ThemeContext";
import { Routers } from "./routers";

// Componente principal da aplicação
function App() {
  return (
    <ThemeProvider>
      <Routers />
    </ThemeProvider>
  );
}

export default App;