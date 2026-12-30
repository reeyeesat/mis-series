import { useState } from "react";
import { useSeries } from "../hooks/useSeries";

export default function SeriesForm() {
  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState("");
  const [seasons, setSeasons] = useState("");
  const [watched, setWatched] = useState(false);
  const [errors, setErrors] = useState({});

  const { addSerie } = useSeries();

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (title.trim() === "") newErrors.title = "El título es obligatorio";
    if (platform === "") newErrors.platform = "Elige una plataforma";
    if (Number(seasons) <= 0)
      newErrors.seasons = "Indica un número de temporadas mayor que 0";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    addSerie({
      title: title,
      platform: platform,
      seasons: Number(seasons),
      watched: watched,
    });

    setTitle("");
    setPlatform("");
    setSeasons("");
    setWatched(false);
    setErrors({});
  };

  return (
    <>
      <h4>Añade una serie</h4>
      <form className="series-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <input
            type="text"
            placeholder="Título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {errors.title && <span className="form-error">{errors.title}</span>}
        </div>

        <div className="form-field">
          <input
            type="number"
            placeholder="Temporadas"
            value={seasons}
            onChange={(e) => setSeasons(e.target.value)}
          />
          {errors.seasons && (
            <span className="form-error">{errors.seasons}</span>
          )}
        </div>
        <div className="form-field">
          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
          >
            <option value="">Plataforma</option>
            <option value="Netflix">Netflix</option>
            <option value="Disney+">Disney</option>
            <option value="HBO Max">HBO Max</option>
            <option value="Prime Video">Prime Video</option>
            <option value="Otra">Otra</option>
          </select>
          {errors.platform && (
            <span className="form-error">{errors.platform}</span>
          )}
        </div>

        <div className="form-field">
          <label>
            <input
              type="checkbox"
              checked={watched}
              onChange={(e) => setWatched(e.target.checked)}
            />
            Vista
          </label>
        </div>
        <button className="btn">Añadir</button>
      </form>
    </>
  );
}
