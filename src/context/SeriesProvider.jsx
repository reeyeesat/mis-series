import { useState, useCallback, useMemo } from "react";
import { initialSeries } from "../data/initialSeries";
import { SeriesContext } from "./SeriesContext";

export function SeriesProvider({ children }) {
  const [series, setSeries] = useState(initialSeries);


const removeSerie = useCallback(
(id) => setSeries((prev) => prev.filter((s) => s.id !== id)),
[]
);

const addSerie = useCallback(
(serie) => setSeries((prev) => [...prev,{ ...serie, id: Date.now()}]),
[]
);

const toggleWatched = useCallback(
(id) => setSeries((prev) => prev.map((s) => s.id === id ? {...s, watched: !s.watched} : s)),
[]
);

const total = series.length
const vistas = series.filter((s) => s.watched === true).length
const temporadas = series.filter((s) => s.watched === true).reduce((suma, valor) => suma + valor.seasons, 0)

const value = useMemo(() => ({ series, removeSerie, addSerie, toggleWatched, total, vistas, temporadas }), [series, removeSerie, addSerie, toggleWatched,total, vistas, temporadas]);

  return (
    <SeriesContext value={value}>
        {children}

    </SeriesContext>
  );
}