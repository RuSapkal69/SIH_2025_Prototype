
import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function StudentProfile() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-60 bg-white border-r shadow-sm p-4 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold mb-6">Menu</h2>
          <ul className="space-y-4">
            <li className="text-gray-700 font-medium cursor-pointer">Dashboard</li>
            <li className="text-gray-700 font-medium cursor-pointer">Profile</li>
          </ul>
        </div>
        <Button className="bg-blue-500 hover:bg-blue-600 text-white">Log Out</Button>
      </div>

      {/* Profile Content */}
      <div className="flex-1 p-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold">Student Profile</h2>
              <p className="text-gray-500">Manage your student details</p>
            </div>
            <Button className="bg-blue-500">Edit</Button>
          </div>

          {/* Profile Fields */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="font-medium">Full Name</label>
              <input className="w-full border rounded p-2 mt-1" placeholder="Enter full name" />
            </div>
            <div>
              <label className="font-medium">Nick Name</label>
              <input className="w-full border rounded p-2 mt-1" placeholder="Enter nickname" />
            </div>
            <div>
              <label className="font-medium">Gender</label>
              <select className="w-full border rounded p-2 mt-1">
                <option>Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="font-medium">Age</label>
              <input type="number" className="w-full border rounded p-2 mt-1" placeholder="Enter age" />
            </div>
            <div>
              <label className="font-medium">Language</label>
              <input className="w-full border rounded p-2 mt-1" placeholder="Enter language" />
            </div>
            <div>
              <label className="font-medium">Address</label>
              <input className="w-full border rounded p-2 mt-1" placeholder="Enter address" />
            </div>
            <div>
              <label className="font-medium">Email</label>
              <input type="email" className="w-full border rounded p-2 mt-1" placeholder="Enter email" />
            </div>
            <div>
              <label className="font-medium">College / Department</label>
              <input className="w-full border rounded p-2 mt-1" placeholder="Enter college/department" />
            </div>
            <div>
              <label className="font-medium">Year of Study</label>
              <input className="w-full border rounded p-2 mt-1" placeholder="Enter year" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function CounsellorProfile() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-60 bg-white border-r shadow-sm p-4 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold mb-6">Menu</h2>
          <ul className="space-y-4">
            <li className="text-gray-700 font-medium cursor-pointer">Dashboard</li>
            <li className="text-gray-700 font-medium cursor-pointer">Profile</li>
          </ul>
        </div>
        <Button className="bg-blue-500 hover:bg-blue-600 text-white">Log Out</Button>
      </div>

      {/* Profile Content */}
      <div className="flex-1 p-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold">Counsellor Profile</h2>
              <p className="text-gray-500">Manage your counsellor details</p>
            </div>
            <Button className="bg-blue-500">Edit</Button>
          </div>

          {/* Profile Fields */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="font-medium">Full Name</label>
              <input className="w-full border rounded p-2 mt-1" placeholder="Enter full name" />
            </div>
            <div>
              <label className="font-medium">Specialization</label>
              <input className="w-full border rounded p-2 mt-1" placeholder="E.g. Stress, Anxiety" />
            </div>
            <div>
              <label className="font-medium">Gender</label>
              <select className="w-full border rounded p-2 mt-1">
                <option>Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label className="font-medium">Experience (Years)</label>
              <input type="number" className="w-full border rounded p-2 mt-1" placeholder="Enter experience" />
            </div>
            <div>
              <label className="font-medium">Contact Number</label>
              <input type="tel" className="w-full border rounded p-2 mt-1" placeholder="Enter phone number" />
            </div>
            <div>
              <label className="font-medium">Email</label>
              <input type="email" className="w-full border rounded p-2 mt-1" placeholder="Enter email" />
            </div>
            <div>
              <label className="font-medium">Available Timings</label>
              <input className="w-full border rounded p-2 mt-1" placeholder="E.g. Mon-Fri 10AM-5PM" />
            </div>
            <div>
              <label className="font-medium">Languages Spoken</label>
              <input className="w-full border rounded p-2 mt-1" placeholder="E.g. English, Hindi" />
            </div>
            <div>
              <label className="font-medium">Office Address</label>
              <input className="w-full border rounded p-2 mt-1" placeholder="Enter office address" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
