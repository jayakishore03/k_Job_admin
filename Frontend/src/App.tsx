import React, { useState, useEffect } from "react";
// Custom Components
import Header from "./components/Header";
import JobSearch from "./components/JobSearch";
import JobCard from "./components/JobCard";
import CreateJobModal from "./components/CreateJobModal";
import LoginModal from "./components/LoginModal";
import SignupModal from "./components/SignupModal";
// Types
import { Job, User } from "./types";
// Storage utils
import { loadJobs, saveJobs } from "./utils/storage";

const initialJobsData: Job[] = [
  {
    id: 1,
    title: "Full Stack Developer",
    company: "Amazon",
    logo: "amazon",
    experience: "5+ 1-3 yr Exp",
    location: "Onsite",
    salary: "12LPA",
    postedTime: "24h Ago",
    description: "Build scalable applications for Amazon...",
    postedBy: "system",
  },
  {
    id: 2,
    title: "Node Js Developer",
    company: "Tesla",
    logo: "tesla",
    experience: "3+ 1-3 yr Exp",
    location: "Remote",
    salary: "15LPA",
    postedTime: "2 days ago",
    description: "Work on backend APIs for Tesla projects...",
    postedBy: "system",
  },
  {
    id: 3,
    title: "Frontend Engineer",
    company: "Google",
    logo: "google",
    experience: "2+ 0-2 yr Exp",
    location: "Hybrid",
    salary: "10LPA",
    postedTime: "3 days ago",
    description: "Develop responsive UI with React and Next.js...",
    postedBy: "system",
  },
  {
    id: 4,
    title: "Data Scientist",
    company: "Microsoft",
    logo: "microsoft",
    experience: "4+ 2-4 yr Exp",
    location: "Remote",
    salary: "18LPA",
    postedTime: "5 days ago",
    description: "Analyze large datasets and build ML models...",
    postedBy: "system",
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "Netflix",
    logo: "netflix",
    experience: "3+ 2-3 yr Exp",
    location: "Onsite",
    salary: "14LPA",
    postedTime: "1 week ago",
    description: "Manage CI/CD pipelines and cloud deployments...",
    postedBy: "system",
  },
  {
    id: 6,
    title: "AI Researcher",
    company: "OpenAI",
    logo: "openai",
    experience: "5+ 3-5 yr Exp",
    location: "Hybrid",
    salary: "20LPA",
    postedTime: "1 week ago",
    description: "Conduct AI research and develop cutting-edge models...",
    postedBy: "system",
  },
  {
    id: 7,
    title: "Mobile App Developer",
    company: "Meta",
    logo: "meta",
    experience: "2+ 1-2 yr Exp",
    location: "Onsite",
    salary: "11LPA",
    postedTime: "10 days ago",
    description: "Develop cross-platform apps using React Native...",
    postedBy: "system",
  },
  {
    id: 8,
    title: "Cybersecurity Analyst",
    company: "IBM",
    logo: "ibm",
    experience: "3+ 2-3 yr Exp",
    location: "Remote",
    salary: "13LPA",
    postedTime: "2 weeks ago",
    description: "Monitor and secure IBM's global infrastructure...",
    postedBy: "system",
  },
];

function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [showCreateJobModal, setShowCreateJobModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedJobType, setSelectedJobType] = useState("");
  const [salaryRange, setSalaryRange] = useState([50, 200]); // [5LPA–20LPA]

  useEffect(() => {
    const savedJobs = loadJobs();
    if (savedJobs && savedJobs.length > 0) {
      setJobs(savedJobs);
    } else {
      setJobs(initialJobsData);
      saveJobs(initialJobsData);
    }
  }, []);

  const handleLogin = (userData: User) => {
    setIsLoggedIn(true);
    setCurrentUser(userData);
    setShowLoginModal(false);
  };

  const handleSignup = (userData: User) => {
    setIsLoggedIn(true);
    setCurrentUser(userData);
    setShowSignupModal(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  const handleCreateJob = (
    jobData: Omit<Job, "id" | "postedTime" | "postedBy">
  ) => {
    const newJob: Job = {
      ...jobData,
      id: Date.now(),
      postedTime: "Just now",
      postedBy: currentUser?.email || "anonymous",
    };
    const updatedJobs = [newJob, ...jobs];
    setJobs(updatedJobs);
    saveJobs(updatedJobs);
    setShowCreateJobModal(false);
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation =
      !selectedLocation || job.location === selectedLocation;
    const matchesJobType =
      !selectedJobType ||
      job.title.toLowerCase().includes(selectedJobType.toLowerCase());

    const jobSalaryLPA = parseInt(job.salary.replace(/[^0-9]/g, ""), 10) || 0;
    const minSliderLPA = salaryRange[0] / 10;
    const maxSliderLPA = salaryRange[1] / 10;
    const matchesSalary =
      jobSalaryLPA >= minSliderLPA && jobSalaryLPA <= maxSliderLPA;

    return matchesSearch && matchesLocation && matchesJobType && matchesSalary;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onCreateJob={() => setShowCreateJobModal(true)}
        onLogin={() => setShowLoginModal(true)}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        currentUser={currentUser}
      />
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Job Search + Browse Jobs */}
        <JobSearch
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          selectedJobType={selectedJobType}
          setSelectedJobType={setSelectedJobType}
          salaryRange={salaryRange}
          setSalaryRange={setSalaryRange}
        />
        {/* All Jobs (posted + default) */}
        <div className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Available Jobs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => <JobCard key={job.id} job={job} />)
            ) : (
              <div className="col-span-full text-center text-gray-500 py-12">
                No jobs found for selected filters.
              </div>
            )}
          </div>
        </div>
      </main>
      {/* Modals */}
      {showCreateJobModal && (
        <CreateJobModal
          onClose={() => setShowCreateJobModal(false)}
          onCreateJob={handleCreateJob}
        />
      )}
      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onLogin={handleLogin}
          onSwitchToSignup={() => {
            setShowLoginModal(false);
            setShowSignupModal(true);
          }}
        />
      )}
      {showSignupModal && (
        <SignupModal
          onClose={() => setShowSignupModal(false)}
          onSignup={handleSignup}
          onSwitchToLogin={() => {
            setShowSignupModal(false);
            setShowLoginModal(true);
          }}
        />
      )}
    </div>
  );
}

export default App;
