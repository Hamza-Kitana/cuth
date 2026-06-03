import { createContext, useContext } from "react";

const BookingContext = createContext<{ openBooking: () => void }>({
  openBooking: () => {},
});

export function useBooking() {
  return useContext(BookingContext);
}

export { BookingContext };
