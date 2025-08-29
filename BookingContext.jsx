// src/context/BookingContext.jsx
import React, { createContext, useState, useContext } from "react";

// إنشاء الـ Context
const BookingContext = createContext();

// Hook جاهز للاستخدام
export function useBooking() {
  return useContext(BookingContext);
}

// Provider عشان يلف حوالين الـ App
export function BookingProvider({ children }) {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <BookingContext.Provider value={{ selectedService, setSelectedService }}>
      {children}
    </BookingContext.Provider>
  );
}
