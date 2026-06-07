import { useParams } from "react-router-dom";
import destinations from "../data/destinations";

function DestinationDetails() {
  const { id } = useParams();

  const destination =
    destinations.find(
      (item) => item.id === Number(id)
    );

  if (!destination) {
    return <h2>Destination Not Found</h2>;
  }

  return (
    <div className="details">
      <h2>{destination.name}</h2>

      <p>
        Country:
        {" "}
        {destination.country}
      </p>

      <p>
        Price:
        {" "}
        ₹{destination.price}
      </p>
    </div>
  );
}

export default DestinationDetails;