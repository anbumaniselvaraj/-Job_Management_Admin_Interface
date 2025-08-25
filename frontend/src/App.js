import React, { useState, useEffect } from "react";
import { Search, MapPin, Users, Eye } from "lucide-react";
import "../src/App.css";
import axios from "axios";

const JobBoard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");
  const [salaryRange, setSalaryRange] = useState([650, 800]);
  const [showCreateJobModal, setShowCreateJobModal] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [applyFilters, setApplyFilters] = useState(false);

  // Create job form states
  const [jobTitle, setJobTitle] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [jobLocation, setJobLocation] = useState("");
  const [jobTypeForm, setJobTypeForm] = useState("");
  const [salaryMin, setSalaryMin] = useState("");
  const [salaryMax, setSalaryMax] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [applicationDeadline, setApplicationDeadline] = useState("");

  // Fetch jobs on component mount
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.get("http://localhost:4000/api/jobs/");
      console.log("Raw API Response:", response.data);
      const jobData = Array.isArray(response.data)
        ? response.data
        : response.data.jobs || [];
      const normalizedJobs = jobData.map((job) => ({
        _id: job._id || job.id || Math.random().toString(),
        title: job.title || job.jobTitle || "Untitled Job",
        company: job.company || job.companyName || "Unknown Company",
        location: job.location?.toLowerCase() || "unknown",
        jobType: job.jobType?.toLowerCase() || "unknown",
        salaryMin: parseInt(job.salaryMin || job.minSalary) || 0,
        salaryMax: parseInt(job.salaryMax || job.maxSalary) || 0,
        description:
          job.description || job.jobDescription || "No description provided",
        applicationDeadline: job.applicationDeadline || job.deadline || "",
        logo: job.logo || job.company?.[0]?.toUpperCase() || "J",
        logoColor: job.logoColor || "#f97316",
        logoTextColor: job.logoTextColor || "#ffffff",
        createdAt: job.createdAt || job.dateCreated || new Date().toISOString(),
        experience: job.experience || "1-3 yr Exp",
      }));
      console.log("Normalized Jobs:", normalizedJobs);
      setJobs(normalizedJobs);
    } catch (error) {
      console.error(
        "Error fetching jobs:",
        error.message,
        error.response?.data
      );
      setError(
        "Failed to fetch jobs. Please check if the backend server is running and try again."
      );
      setJobs([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateJob = async () => {
    if (
      !jobTitle ||
      !companyName ||
      !jobLocation ||
      !jobTypeForm ||
      !salaryMin ||
      !salaryMax ||
      !jobDescription
    ) {
      setError("Please fill in all required fields.");
      return;
    }
    if (parseInt(salaryMin) > parseInt(salaryMax)) {
      setError("Minimum salary cannot be greater than maximum salary.");
      return;
    }
    try {
      const jobData = {
        title: jobTitle,
        company: companyName,
        location: jobLocation.toLowerCase(),
        jobType: jobTypeForm.toLowerCase(),
        salaryMin: parseInt(salaryMin),
        salaryMax: parseInt(salaryMax),
        description: jobDescription,
        applicationDeadline,
        logo: companyName[0]?.toUpperCase() || "J",
        logoColor: "#f97316",
        logoTextColor: "#ffffff",
        experience: "1-3 yr Exp",
      };
      console.log("Saving Job:", jobData);
      await axios.post("http://localhost:4000/api/jobs/create", jobData);
      fetchJobs();
      resetForm();
      setShowCreateJobModal(false);
    } catch (error) {
      console.error("Error saving job:", error.message, error.response?.data);
      setError("Failed to save job. Please try again.");
    }
  };

  const resetForm = () => {
    setJobTitle("");
    setCompanyName("");
    setJobLocation("");
    setJobTypeForm("");
    setSalaryMin("");
    setSalaryMax("");
    setJobDescription("");
    setApplicationDeadline("");
    setError(null);
  };

  // Handle salary range slider changes
  const handleSalaryRangeChange = (index) => (e) => {
    const newValue = parseInt(e.target.value);
    const newRange = [...salaryRange];
    newRange[index] = newValue;
    if (index === 0 && newValue > salaryRange[1]) {
      newRange[1] = newValue;
    } else if (index === 1 && newValue < salaryRange[0]) {
      newRange[0] = newValue;
    }
    setSalaryRange(newRange);
  };

  // Filter jobs based on search criteria
  const filteredJobs = applyFilters
    ? jobs.filter(
        (job) =>
          job.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
          (!location || job.location === location.toLowerCase()) &&
          (!jobType || job.jobType === jobType.toLowerCase()) &&
          job.salaryMin >= salaryRange[0] * 1000 &&
          job.salaryMax <= salaryRange[1] * 1000
      )
    : jobs;

  console.log("Displayed Jobs:", filteredJobs);

  return (
    <div className="min-h-screen from-purple-50">
      <div>
        {/* Header */}
        <div className="container header-section">
          <div
            style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 90px" }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center" }}>
                <div className="logo-section">
                  <div className="logo-inner">

                  </div>
                </div>
              </div>
              <div className="nav-menu">
                <a href="#" className="nav-item active">
                  Home
                </a>
                <a href="#" className="nav-item">
                  Find Jobs
                </a>
                <a href="#" className="nav-item">
                  Find Talents
                </a>
                <a href="#" className="nav-item">
                  About us
                </a>
                <a href="#" className="nav-item">
                  Testimonials
                </a>
              </div>
              <button
                className="create-jobs-btn"
                onClick={() => setShowCreateJobModal(true)}
              >
                Create Jobs
              </button>
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="search-container">
          <div className="search-grid">
            <div className="search-input-group">
              <Search className="search-icon" />
              <input
                className="search-input"
                type="text"
                placeholder="Search By Job Title, Role"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="search-input-group">
              <MapPin className="search-icon" />
              <select
                className="search-input"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                <option value="">Preferred Location</option>
                <option value="remote">Remote</option>
                <option value="onsite">Onsite</option>
                <option value="hybrid">Hybrid</option>
                <option value="chennai">Chennai</option>
                <option value="mumbai">Mumbai</option>
                <option value="bangalore">Bangalore</option>
              </select>
            </div>
            <div className="search-input-group">
              <Users className="search-icon" />
              <select
                className="search-input"
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
              >
                <option value="">Job type</option>
                <option value="fulltime">Full-time</option>
                <option value="parttime">Part-time</option>
                <option value="contract">Contract</option>
                <option value="internship">Internship</option>
              </select>
            </div>
            <div className="salary-section">
              <label className="salary-label">Salary Per Month</label>
              <div className="salary-range">
                ₹{salaryRange[0]}k - ₹{salaryRange[1]}k
              </div>
              <div className="range-slider">
                <input
                  type="range"
                  min="50"
                  max="1000"
                  value={salaryRange[0]}
                  onChange={handleSalaryRangeChange(0)}
                  className="range-input"
                />
                <input
                  type="range"
                  min="50"
                  max="1000"
                  value={salaryRange[1]}
                  onChange={handleSalaryRangeChange(1)}
                  className="range-input"
                />
                <div
                  className="range-track"
                  style={{
                    left: `${((salaryRange[0] - 50) / 950) * 100}%`,
                    width: `${
                      ((salaryRange[1] - salaryRange[0]) / 950) * 100
                    }%`,
                  }}
                ></div>
                <div
                  className="range-thumb"
                  style={{ left: `${((salaryRange[0] - 50) / 950) * 100}%` }}
                ></div>
                <div
                  className="range-thumb"
                  style={{ left: `${((salaryRange[1] - 50) / 950) * 100}%` }}
                ></div>
              </div>
            </div>
            {/* <button
              className="apply-filters-btn"
              onClick={() => setApplyFilters(true)}
            >
              Apply Filters
            </button> */}
          </div>
        </div>

        {/* Jobs Section */}
        <div className="jobs-section">
          <div className="jobs-grid">
            {isLoading ? (
              <div>Loading...</div>
            ) : error ? (
              <div className="error-message">{error}</div>
            ) : filteredJobs.length === 0 ? (
              <div>No jobs found.</div>
            ) : (
              filteredJobs.map((job) => (
                <div key={job._id} className="job-card">
                  <div className="job-date">
                    {new Date(job.createdAt).toLocaleDateString()}
                  </div>
                  <div
                    className="company-logo"
                    style={{
                      backgroundColor: job.logoColor,
                      color: job.logoTextColor,
                    }}
                  >
                    {job.logo}
                  </div>
                  <h3 className="job-title">{job.title}</h3>
                  <div className="job-details">
                    <div className="job-detail">
                      <Users className="job-detail-icon" />
                      <span>{job.experience}</span>
                    </div>
                    <div className="job-detail">
                      <MapPin className="job-detail-icon" />
                      <span>{job.location}</span>
                    </div>
                    <div className="job-detail">
                      <Eye className="job-detail-icon" />
                      <span>₹{job.salaryMin / 100000}Lpa</span>
                    </div>
                  </div>
                  <div className="job-description">
                    <ul>
                      {job.description.split("\n").map((item, index) => (
                        <li key={index}>
                          <span className="bullet">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button className="apply-btn">Apply Now</button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Create Job Modal */}
        {showCreateJobModal && (
          <div
            className="modal-overlay"
            onClick={(e) =>
              e.target === e.currentTarget && setShowCreateJobModal(false)
            }
          >
            <div className="modal-content">
              <div className="modal-header">
                <h2 className="modal-title">Create Job Opening</h2>
                <button
                  className="close-btn"
                  onClick={() => setShowCreateJobModal(false)}
                >
                  ×
                </button>
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Job Title</label>
                  <input
                    className="form-input"
                    type="text"
                    placeholder="Full Stack Developer"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Company Name</label>
                  <input
                    className="form-input"
                    type="text"
                    placeholder="Amazon"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Location</label>
                  <select
                    className="form-select"
                    value={jobLocation}
                    onChange={(e) => setJobLocation(e.target.value)}
                  >
                    <option value="">Select Location</option>
                    <option value="remote">Remote</option>
                    <option value="onsite">Onsite</option>
                    <option value="hybrid">Hybrid</option>
                    <option value="chennai">Chennai</option>
                    <option value="mumbai">Mumbai</option>
                    <option value="bangalore">Bangalore</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Job Type</label>
                  <select
                    className="form-select"
                    value={jobTypeForm}
                    onChange={(e) => setJobTypeForm(e.target.value)}
                  >
                    <option value="">Select Job Type</option>
                    <option value="fulltime">Full-time</option>
                    <option value="parttime">Part-time</option>
                    <option value="contract">Contract</option>
                    <option value="internship">Internship</option>
                  </select>
                </div>
                {/* <div className="form-group full-width">
                  <label className="form-label">Salary Range</label>
                  <div className="salary-inputs">
                    <input
                      className="form-input"
                      type="number"
                      placeholder="600000"
                      value={salaryMin}
                      onChange={(e) => setSalaryMin(e.target.value)}
                    />
                    <input
                      className="form-input"
                      type="number"
                      placeholder="800000"
                      value={salaryMax}
                      onChange={(e) => setSalaryMax(e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Application Deadline</label>
                  <input
                    className="form-input"
                    type="date"
                    value={applicationDeadline}
                    onChange={(e) => setApplicationDeadline(e.target.value)}
                  />
                </div> */}
                <div className="form-group">
                  <label className="form-label">Salary Range</label>
                  <div className="salary-inputs inline-fields">
                    <input
                      className="form-input"
                      type="number"
                      placeholder="600000"
                      value={salaryMin}
                      onChange={(e) => setSalaryMin(e.target.value)}
                    />
                    <input
                      className="form-input"
                      type="number"
                      placeholder="800000"
                      value={salaryMax}
                      onChange={(e) => setSalaryMax(e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Application Deadline</label>
                  <input
                    className="form-input"
                    type="date"
                    value={applicationDeadline}
                    onChange={(e) => setApplicationDeadline(e.target.value)}
                  />
                </div>
                <div className="form-group full-width">
                  <label className="form-label">Job Description</label>
                  <textarea
                    className="form-textarea"
                    rows="4"
                    placeholder="Please share a description to let the candidate know more about the job role"
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                  ></textarea>
                </div>
              </div>
              {error && <div className="error-message">{error}</div>}
              <div className="modal-footer">
                <button className="btn-secondary" onClick={resetForm}>
                  Save Draft ↗
                </button>
                <button className="btn-primary" onClick={handleCreateJob}>
                  Publish →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobBoard;
