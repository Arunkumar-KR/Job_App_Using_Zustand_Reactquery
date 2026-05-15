import { create } from "zustand";

export const useJobs = create((set, get) => ({

  jobs: JSON.parse(localStorage.getItem("jobs")) || [],

  //  set jobs (from API)
  setJobs: (newJobs) => {
    const currentJobs = get().jobs;

    //  Avoid overwriting recruiter jobs
    if (currentJobs.length === 0) {
      localStorage.setItem("jobs", JSON.stringify(newJobs));
      set({ jobs: newJobs });
    }
  },

  //  Add new job
  addJob: (job) => {
    const updatedJobs = [job, ...get().jobs];

    localStorage.setItem("jobs", JSON.stringify(updatedJobs));

    set({ jobs: updatedJobs });
  },

  //  Delete job
  deleteJob: (id) => {
    const updatedJobs = get().jobs.filter((job) => job.id !== id);

    localStorage.setItem("jobs", JSON.stringify(updatedJobs));

    set({ jobs: updatedJobs });
  },

  //  Update job
  updateJob: (updatedJob) => {
    const updatedJobs = get().jobs.map((job) =>
      job.id === updatedJob.id ? updatedJob : job
    );

    localStorage.setItem("jobs", JSON.stringify(updatedJobs));

    set({ jobs: updatedJobs });
  },

}));
