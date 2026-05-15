import { useSavedJobs } from "../store/useSavedJobs";
import JobCard from "../components/JobCard";

export default function SavedJobs() {

  const { savedJobs } = useSavedJobs();

  return (
    <div className="p-4">

      <h2 className="text-2xl mb-4">Saved Jobs</h2>

      {savedJobs.length === 0 && (
        <p>No jobs saved yet</p>
      )}

      {savedJobs.map(job => (
        <JobCard key={job.id} job={job} />
      ))}

    </div>
  );
}
