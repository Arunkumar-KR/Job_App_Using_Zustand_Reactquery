import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchJobs } from "../api/jobsApi";

import JobCard from "../components/JobCard";
import SkeletonCard from "../components/SkeletonCard";
import SearchBar from "../components/SearchBar";
import { useJobs } from "../store/useJobs";

export default function Home({ role }) {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [jobType, setJobType] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [newJob, setNewJob] = useState({
    title: "",
    company_name: "",
    candidate_required_location: "",
    salary: "",
    url: "",
    job_type: "full_time",
    category: "engineering"
  });

  const { jobs, setJobs, addJob } = useJobs();

  // API CALL
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["jobs"],
    queryFn: fetchJobs
  });

  // Load API jobs once
  useEffect(() => {
    if (data && jobs.length === 0) {
      setJobs(data);
    }
  }, [data]);

  // FILTER LOGIC
  const filteredJobs = jobs.filter((job) => {

    const searchMatch =
      !search ||
      job.title?.toLowerCase().includes(search) ||
      job.company_name?.toLowerCase().includes(search) ||
      job.candidate_required_location?.toLowerCase().includes(search);

    const categoryMatch =
      !category ||
      job.category?.toLowerCase().includes(category);

    const typeMatch =
      !jobType ||
      job.job_type?.toLowerCase().includes(jobType);

    return searchMatch && categoryMatch && typeMatch;
  });

  // Loading UI
  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  // Error UI
  if (isError) {
    return (
      <div className="h-[60vh] flex justify-center items-center">
        <button
          onClick={refetch}
          className="bg-red-500 text-white px-6 py-2 rounded-lg"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen">

      <div className="max-w-6xl mx-auto p-6">

        {/* ✅ Header */}
        <h1 className="text-3xl font-bold mb-6">Remote Jobs</h1>

        {/* ✅ Search + Filters */}
        <div className="bg-white p-4 rounded-xl shadow mb-6 flex flex-col md:flex-row gap-4">

          {/* Search */}
          <div className="flex-1">
            <SearchBar setSearch={setSearch} />
          </div>

          {/* Job Type */}
          <select
            className="border p-2 rounded"
            onChange={(e) => setJobType(e.target.value)}
          >
            <option value="">All Types</option>
            <option value="full_time">Full-time</option>
            <option value="part_time">Part-time</option>
            <option value="contract">Contract</option>
          </select>

          {/* Category */}
          <select
            className="border p-2 rounded"
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="engineering">Engineering</option>
            <option value="design">Design</option>
            <option value="marketing">Marketing</option>
          </select>

        </div>

        {/* ✅ Recruiter Add Job */}
        {role === "recruiter" && (
          <div className="bg-white p-4 rounded-xl shadow mb-6">

            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
            >
              {showForm ? "Close" : "Add Job"}
            </button>

            {showForm && (
              <div className="flex flex-col gap-2">

                <input
                  placeholder="Title"
                  className="border p-2 rounded"
                  value={newJob.title}
                  onChange={(e) =>
                    setNewJob({ ...newJob, title: e.target.value })
                  }
                />

                <input
                  placeholder="Company"
                  className="border p-2 rounded"
                  value={newJob.company_name}
                  onChange={(e) =>
                    setNewJob({ ...newJob, company_name: e.target.value })
                  }
                />

                <input
                  placeholder="Location"
                  className="border p-2 rounded"
                  value={newJob.candidate_required_location}
                  onChange={(e) =>
                    setNewJob({
                      ...newJob,
                      candidate_required_location: e.target.value
                    })
                  }
                />

                {/* ✅ Job Type select */}
                <select
                  className="border p-2 rounded"
                  value={newJob.job_type}
                  onChange={(e) =>
                    setNewJob({
                      ...newJob,
                      job_type: e.target.value
                    })
                  }
                >
                  <option value="full_time">Full-time</option>
                  <option value="part_time">Part-time</option>
                  <option value="contract">Contract</option>
                </select>

                {/* ✅ Category select */}
                <select
                  className="border p-2 rounded"
                  value={newJob.category}
                  onChange={(e) =>
                    setNewJob({
                      ...newJob,
                      category: e.target.value
                    })
                  }
                >
                  <option value="engineering">Engineering</option>
                  <option value="design">Design</option>
                  <option value="marketing">Marketing</option>
                </select>

                <button
                  onClick={() => {

                    if (!newJob.title || !newJob.company_name) {
                      alert("Fill required fields");
                      return;
                    }

                    addJob({
                      ...newJob,
                      id: Date.now()
                    });

                    setNewJob({
                      title: "",
                      company_name: "",
                      candidate_required_location: "",
                      salary: "",
                      url: "",
                      job_type: "full_time",
                      category: "engineering"
                    });

                    setShowForm(false);
                  }}
                  className="bg-green-500 text-white p-2 rounded"
                >
                  Save
                </button>

              </div>
            )}
          </div>
        )}

        {/* ✅ Results Count */}
        <p className="text-sm text-gray-500 mb-4">
          {filteredJobs.length} jobs found
        </p>

        {/* ✅ Jobs */}
        {filteredJobs.length === 0 ? (
          <p className="text-center text-gray-500">No jobs found</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} role={role} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}