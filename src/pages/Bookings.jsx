import {
  useReducer,
  useRef,
  useState,
  useEffect,
} from "react";

import { bookingReducer } from "../reducer/bookingReducer";

function Bookings() {
  const [bookings, dispatch] = useReducer(
    bookingReducer,
    [],
    () => {
      const saved =
        localStorage.getItem("bookings");

      return saved
        ? JSON.parse(saved)
        : [];
    }
  );

  const [name, setName] =
    useState("");

  const inputRef = useRef();

  useEffect(() => {
    localStorage.setItem(
      "bookings",
      JSON.stringify(bookings)
    );
  }, [bookings]);

  const addBooking = () => {
    if (name.trim() === "") {
      alert(
        "Please enter traveler name"
      );
      return;
    }

    dispatch({
      type: "ADD",
      payload: {
        id: Date.now(),
        name,
      },
    });

    setName("");

    inputRef.current.focus();
  };

  return (
    <div className="container">
      <h1>Bookings</h1>

      <input
        ref={inputRef}
        placeholder="Traveler Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <button
        onClick={addBooking}
      >
        Add Booking
      </button>

      {bookings.length === 0 ? (
        <h3>
          No Bookings Available
        </h3>
      ) : (
        bookings.map(
          (booking) => (
            <div
              key={booking.id}
              className="booking"
            >
              <span>
                {booking.name}
              </span>

              <button
                onClick={() =>
                  dispatch({
                    type:
                      "DELETE",
                    payload:
                      booking.id,
                  })
                }
              >
                Delete
              </button>
            </div>
          )
        )
      )}
    </div>
  );
}

export default Bookings;