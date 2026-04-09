import { create } from "zustand";

/** Wizard state for the booking flow (expanded in Step 6). */
export type BookingWizardState = {
  cinemaId: string | null;
  showtimeId: string | null;
  selectedSeatIds: string[];
  reset: () => void;
  setCinema: (id: string | null) => void;
  setShowtime: (id: string | null) => void;
  toggleSeat: (seatId: string) => void;
};

export const useBookingStore = create<BookingWizardState>((set) => ({
  cinemaId: null,
  showtimeId: null,
  selectedSeatIds: [],
  reset: () =>
    set({ cinemaId: null, showtimeId: null, selectedSeatIds: [] }),
  setCinema: (cinemaId) => set({ cinemaId }),
  setShowtime: (showtimeId) =>
    set({ showtimeId, selectedSeatIds: [] }),
  toggleSeat: (seatId) =>
    set((s) => ({
      selectedSeatIds: s.selectedSeatIds.includes(seatId)
        ? s.selectedSeatIds.filter((id) => id !== seatId)
        : [...s.selectedSeatIds, seatId],
    })),
}));
