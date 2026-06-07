import { useState } from "react";

function AddDestination() {
  const [name, setName] =
    useState("");

  const [country, setCountry] =
    useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!name || !country) {
      alert("Fill all fields");
      return;
    }

    alert(
      `Destination Added: ${name}`
    );

    setName("");
    setCountry("");
  };

  return (
    <div className="container">
      <h1>Add Destination</h1>

      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Destination Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Country"
          value={country}
          onChange={(e) =>
            setCountry(e.target.value)
          }
        />

        <button>
          Add Destination
        </button>
      </form>
    </div>
  );
}

export default AddDestination;