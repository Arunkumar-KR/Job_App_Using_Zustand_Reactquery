import { create } from "zustand";

export const useSavedJobs = create((set) => ({
  savedJobs: [],

  toggleSave: (job) =>
    set((state) => {
      const exists = state.savedJobs.find(j => j.id === job.id);

      if (exists) {
        return {
          savedJobs: state.savedJobs.filter(j => j.id !== job.id),
        };
      }

      return {
        savedJobs: [...state.savedJobs, job],
      };
    }),
}));