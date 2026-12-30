import { useContext } from "react"
import { SeriesContext } from "../context/SeriesContext";


export function useSeries() {

    const context = useContext(SeriesContext)
    if (context === null) {
        throw new Error('useSeries debe usarse dentro de <SeriesProvider>');
    }

    return context
}