import React from 'react';
import { Search, MapPin, Briefcase } from 'lucide-react';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';

interface JobSearchProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedLocation: string;
  setSelectedLocation: (location: string) => void;
  selectedJobType: string;
  setSelectedJobType: (type: string) => void;
  salaryRange: number[];
  setSalaryRange: (range: number[]) => void;
}

const minSalary = 0;  // ₹50k
const maxSalary = 200;  // ₹80k
const formatK = (val: number) => `₹${val}k`;

const JobSearch: React.FC<JobSearchProps> = ({
  searchTerm,
  setSearchTerm,
  selectedLocation,
  setSelectedLocation,
  selectedJobType,
  setSelectedJobType,
  salaryRange,
  setSalaryRange,
}) => (
  <div className="bg-white rounded-lg shadow-sm p-6">
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-center">
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search By Job Title, Role"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
      </div>
      <div className="relative">
        <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
        <select
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none bg-white"
        >
          <option value="">Preferred Location</option>
          <option value="Onsite">Onsite</option>
          <option value="Remote">Remote</option>
          <option value="Hybrid">Hybrid</option>
        </select>
      </div>
      <div className="relative">
        <Briefcase className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
        <select
          value={selectedJobType}
          onChange={(e) => setSelectedJobType(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none bg-white"
        >
          <option value="">Job type</option>
          <option value="developer">Developer</option>
          <option value="designer">Designer</option>
          <option value="manager">Manager</option>
        </select>
      </div>
      {/* Dual-thumb slider for salary */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">Salary Per Month</span>
          <span className="text-sm font-medium text-gray-900">
            {formatK(salaryRange[0])} - {formatK(salaryRange[1])}
          </span>
        </div>
        <div className="px-2 py-2">
          <Slider
            range
            min={minSalary}
            max={maxSalary}
            value={salaryRange}
            onChange={(val: number | number[]) => {
              if (Array.isArray(val)) setSalaryRange(val);
            }}
            allowCross={false}
            trackStyle={[{ backgroundColor: '#222', height: 6 }]}
            handleStyle={[
              { borderColor: '#222', height: 20, width: 20, marginTop: -7, backgroundColor: '#0a0909ff' },
              { borderColor: '#222', height: 20, width: 20, marginTop: -7, backgroundColor: '#0c0909ff' }
            ]}
            railStyle={{ backgroundColor: '#ddd', height: 6 }}
          />
          <div className="flex justify-between text-xs mt-2">
            <span>{formatK(minSalary)}</span>
            <span>{formatK(maxSalary)}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default JobSearch;
