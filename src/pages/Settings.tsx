import React, { useState } from 'react';
import { useAttendance } from '../context/AttendanceContext';
import { Database } from 'lucide-react';

export default function Settings() {
  const { seedData } = useAttendance();
  const [isSeeding, setIsSeeding] = useState(false);

  const handleSeed = async () => {
    setIsSeeding(true);
    try {
      await seedData();
      alert('Database seeded successfully!');
    } catch (error) {
      console.error(error);
      alert('Failed to seed database.');
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Data Management</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Seed Mock Database</h3>
              <p className="text-sm text-gray-500">Populate the database with sample students, classes, and records</p>
            </div>
            <button
              onClick={handleSeed}
              disabled={isSeeding}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
            >
              <Database className="w-4 h-4" />
              {isSeeding ? 'Seeding...' : 'Seed Data'}
            </button>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">General Settings</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-900">School Name</h3>
              <p className="text-sm text-gray-500">Visible on reports and emails</p>
            </div>
            <input 
              type="text" 
              defaultValue="Springfield High" 
              className="border border-gray-300 rounded-md px-3 py-2 text-sm w-64"
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Academic Year</h3>
              <p className="text-sm text-gray-500">Current active session</p>
            </div>
            <select className="border border-gray-300 rounded-md px-3 py-2 text-sm w-64 bg-white">
              <option>2023-2024</option>
              <option>2024-2025</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Attendance Rules</h2>
        <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Late Threshold</h3>
              <p className="text-sm text-gray-500">Minutes after class start to mark as late</p>
            </div>
            <div className="flex items-center gap-2">
              <input 
                type="number" 
                defaultValue="15" 
                className="border border-gray-300 rounded-md px-3 py-2 text-sm w-20"
              />
              <span className="text-sm text-gray-500">mins</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-900">Low Attendance Alert</h3>
              <p className="text-sm text-gray-500">Threshold for warning notifications</p>
            </div>
            <div className="flex items-center gap-2">
              <input 
                type="number" 
                defaultValue="75" 
                className="border border-gray-300 rounded-md px-3 py-2 text-sm w-20"
              />
              <span className="text-sm text-gray-500">%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
