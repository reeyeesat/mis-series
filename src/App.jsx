import Header from "./components/Header"
import { SeriesProvider } from "./context/SeriesProvider"
import { ThemeProvider } from "./context/ThemeProvider"


function App() {
  return (
    <ThemeProvider>
      <SeriesProvider>
      <Header/>
      </SeriesProvider>
    </ThemeProvider>
  )
}

export default App
