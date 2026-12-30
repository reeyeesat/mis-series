import Header from "./components/Header"
import SeriesForm from "./components/SeriesForm"
import SeriesList from "./components/SeriesList"
import { SeriesProvider } from "./context/SeriesProvider"
import { ThemeProvider } from "./context/ThemeProvider"


function App() {
  return (
    <ThemeProvider>
      <SeriesProvider>
      <Header/>
      <SeriesForm />
      <SeriesList/>
      </SeriesProvider>
    </ThemeProvider>
  )
}

export default App
