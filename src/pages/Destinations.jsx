import { useSearchParams } from "react-router-dom";
import destinations from "../data/destinations";
import DestinationCard from "../components/DestinationCard";

function Destinations() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") || "";

  const filteredDestinations = destinations.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Destinations</h1>

      <input
        type="text"
        placeholder="Search Destination"
        value={search}
        onChange={(e) =>
          setSearchParams({ search: e.target.value })
        }
      />

      <div className="destination-grid">
        {filteredDestinations.map((destination) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
          />
        ))}
      </div>
    </div>
  );
}

export default Destinations;