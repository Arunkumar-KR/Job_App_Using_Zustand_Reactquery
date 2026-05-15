import { useSavedJobs } from "../store/useSavedJobs";
import { useJobs } from "../store/useJobs";
import { useState } from "react";

export default function JobCard({ job, role }) {

  const { savedJobs, toggleSave } = useSavedJobs();
  const { deleteJob, updateJob } = useJobs();

  const [editing, setEditing] = useState(false);

  // ✅ full editable fields
  const [formData, setFormData] = useState({
    title: job.title,
    company_name: job.company_name,
    candidate_required_location: job.candidate_required_location,
    salary: job.salary,
    url: job.url
  });

  const isSaved = savedJobs.some(j => j.id === job.id);

  return (
    <div className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition">

      {/* ✅ DISPLAY MODE */}
      {!editing ? (
        <>
          <h2 className="text-lg font-semibold">{job.title}</h2>
          <p className="text-gray-600">{job.company_name}</p>

          <div className="flex justify-between mt-2 text-sm">
            <span>{job.candidate_required_location}</span>
            <span className="text-green-600">{job.salary || "N/A"}</span>
          </div>
        </>
      ) : (
        /* ✅ EDIT MODE */
        <div className="flex flex-col gap-2">

          <input
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            className="border p-1 rounded"
            placeholder="Job Title"
          />

          <input
            value={formData.company_name}
            onChange={(e) =>
              setFormData({ ...formData, company_name: e.target.value })
            }
            className="border p-1 rounded"
            placeholder="Company"
          />

          <input
            value={formData.candidate_required_location}
            onChange={(e) =>
              setFormData({
                ...formData,
                candidate_required_location: e.target.value
              })
            }
            className="border p-1 rounded"
            placeholder="Location"
          />

          <input
            value={formData.salary}
            onChange={(e) =>
              setFormData({ ...formData, salary: e.target.value })
            }
            className="border p-1 rounded"
            placeholder="Salary"
          />

          <input
            value={formData.url}
            onChange={(e) =>
              setFormData({ ...formData, url: e.target.value })
            }
            className="border p-1 rounded"
            placeholder="Apply URL"
          />
        </div>
      )}

      {/* ✅ ACTION BUTTONS */}
      <div className="flex gap-2 mt-4 flex-wrap">

        {/* ✅ Save button only for candidate */}
        {role === "candidate" && (
          <button
            onClick={() => toggleSave(job)}
            className={`px-3 py-1 rounded ${
              isSaved ? "bg-yellow-400" : "bg-gray-200"
            }`}
          >
            {isSaved ? "Saved" : "Save"}
          </button>
        )}

        {/* ✅ Apply */}
        {role === "candidate" && job.url && job.url !== "#" && (
          <a
            href={job.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-500 text-white px-3 py-1 rounded active:scale-95"
          >
            Apply
          </a>
        )}

        {/* ✅ Recruiter features */}
        {role === "recruiter" && (
          <>
            {editing ? (
              <>
                <button
                  onClick={() => {
                    updateJob({
                      ...job,
                      ...formData
                    });
                    setEditing(false);
                  }}
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  Save
                </button>

                <button
                  onClick={() => setEditing(false)}
                  className="bg-gray-400 text-white px-3 py-1 rounded"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setEditing(true)}
                  className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => {
                    if (confirm("Delete this job?")) {
                      deleteJob(job.id);
                    }
                  }}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </>
            )}
          </>
        )}

      </div>

    </div>
  );
}