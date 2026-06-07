import { createContext, useState } from "react";

export const BookingContext = createContext();

export function BookingProvider({ children }) {
  const [user] = useState({
    name: "Abubakar",
    role: "Traveler",
  });

  return (
    <BookingContext.Provider value={{ user }}>
      {children}
    </BookingContext.Provider>
  );
}