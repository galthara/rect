import serieseData from "../api/seriesData.json";
import { SeriesCard } from "./SeriesCard";

const NetflixSeries = () => {
  return (
    <ul className="grid grid-three--cols">
      {serieseData.map((curElem) => (
        <SeriesCard key={curElem.id} Data={curElem} />
      ))}
    </ul>
  );
};

export default NetflixSeries;


