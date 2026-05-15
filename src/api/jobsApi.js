import axios from "axios";

export const fetchJobs = async () => {
  const res = await axios.get("https://remotive.com/api/remote-jobs");
  return res.data.jobs;
};
