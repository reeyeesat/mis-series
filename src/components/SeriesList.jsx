import { useSeries } from "../hooks/useSeries";
import SeriesCard from "./SeriesCard";

export default function SeriesList() {
    const {series} = useSeries()

    return (
        <section className="series-list">
            {series.map(s => <SeriesCard key={s.id} serie={s}/>)}
        </section>
    )
}