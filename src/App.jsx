import Header from "./components/Header"
import SeriesList from "./components/SeriesList"
import { SeriesProvider } from "./context/SeriesProvider"
import { ThemeProvider } from "./context/ThemeProvider"


function App() {
  return (
    <ThemeProvider>
      <SeriesProvider>
      <Header/>
      <SeriesList/>
      </SeriesProvider>
    </ThemeProvider>
  )
}

export default App
