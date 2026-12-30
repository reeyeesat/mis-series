import { useSeries } from "../hooks/useSeries";

export default function SeriesCard({ serie }) {
  const { removeSerie, toggleWatched } = useSeries();

  return (
    <article className={serie.watched ? "series-card series-card--watched" : "series-card"}>
      <h3>{serie.title}</h3>
      <p>{serie.platform} · {serie.seasons} temporadas</p>
      <p>{serie.watched ? "Vista" : "Pendiente"}</p>

      <div className="series-card__actions">
        <button className="btn" onClick={() => toggleWatched(serie.id)}>
          {serie.watched ? "Marcar como pendiente" : "Marcar como vista"}
        </button>
        <button className="btn btn--danger" onClick={() => removeSerie(serie.id)}>
          Borrar
        </button>
      </div>
    </article>
  );
}