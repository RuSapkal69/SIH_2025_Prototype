import React from "react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const positiveData = [
  { date: "10 May", wellbeing: 30, emotions: 20 },
  { date: "20 May", wellbeing: 60, emotions: 40 },
  { date: "10 Jun", wellbeing: 70, emotions: 50 },
  { date: "20 Jun", wellbeing: 80, emotions: 55 },
  { date: "10 Jul", wellbeing: 90, emotions: 60 },
];

const negativeData = [
  { date: "15 Apr", stress: 50, burnout: 20, anxiety: 30, depression: 40 },
  { date: "15 May", stress: 60, burnout: 25, anxiety: 45, depression: 50 },
  { date: "15 Jun", stress: 80, burnout: 40, anxiety: 70, depression: 65 },
  { date: "15 Jul", stress: 85, burnout: 50, anxiety: 75, depression: 70 },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-60 bg-white border-r shadow-sm p-4 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold mb-6">Menu</h2>
          <ul className="space-y-4">
            <li className="text-gray-700 font-medium cursor-pointer">My Profile</li>
            <li className="text-gray-700 font-medium cursor-pointer">Dashboard</li>
          </ul>
        </div>
        <Button className="bg-blue-500 hover:bg-blue-600 text-white">Log Out</Button>
      </div>

      {/* Main Dashboard */}
      <div className="flex-1 p-6 space-y-6">
        {/* Top Section */}
        <div className="grid grid-cols-4 gap-6">
          <Card className="p-4 flex flex-col items-center">
            <h3 className="font-bold mb-2">Measure</h3>
            <Button className="bg-green-500 hover:bg-green-600 mb-4">Start</Button>
            <div className="w-full bg-gray-200 h-2 rounded">
              <div className="bg-green-500 h-2 w-1/3 rounded"></div>
            </div>
          </Card>

          <Card className="col-span-3 p-4">
            <h3 className="font-bold mb-4">We recommend these methods for you</h3>
            <div className="grid grid-cols-3 gap-4">
              <Card className="p-2 flex flex-col items-center">
                <span>💭 Thoughts</span>
                <Button className="mt-2 bg-blue-500">Forward</Button>
              </Card>
              <Card className="p-2 flex flex-col items-center">
                <span>🧘 Mindfulness</span>
                <Button className="mt-2 bg-blue-500">Forward</Button>
              </Card>
              <Card className="p-2 flex flex-col items-center">
                🎯 Purpose
                <Button className="mt-2 bg-blue-500">Forward</Button>
              </Card>
            </div>
          </Card>
        </div>

        {/* Emotion Section */}
        <div className="grid grid-cols-3 gap-6">
          <Card className="p-4 flex flex-col items-center">
            <h3 className="font-bold">Positive Emotions</h3>
            <span className="text-5xl my-2">😊</span>
            <div className="w-full bg-gray-200 h-2 rounded">
              <div className="bg-green-500 h-2 w-2/3 rounded"></div>
            </div>
          </Card>

          <Card className="p-4 flex flex-col items-center">
            <h3 className="font-bold">Well-being Monitor</h3>
            <div className="w-20 h-20 border-8 border-yellow-400 rounded-full flex items-center justify-center">
              <span className="text-yellow-500 text-xl">✨</span>
            </div>
          </Card>

          <Card className="p-4 flex flex-col items-center">
            <h3 className="font-bold">Negative Emotions</h3>
            <span className="text-5xl my-2">😞</span>
            <div className="w-full bg-gray-200 h-2 rounded">
              <div className="bg-red-500 h-2 w-1/4 rounded"></div>
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-2 gap-6">
          <Card className="p-4">
            <h3 className="font-bold mb-4">Positive Trends by Month</h3>
            <LineChart width={400} height={250} data={positiveData}>
              <Line type="monotone" dataKey="wellbeing" stroke="#fbbf24" />
              <Line type="monotone" dataKey="emotions" stroke="#10b981" />
              <CartesianGrid stroke="#ccc" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
            </LineChart>
          </Card>

          <Card className="p-4">
            <h3 className="font-bold mb-4">Negative Trends by Month</h3>
            <LineChart width={400} height={250} data={negativeData}>
              <Line type="monotone" dataKey="stress" stroke="#3b82f6" />
              <Line type="monotone" dataKey="burnout" stroke="#ef4444" />
              <Line type="monotone" dataKey="anxiety" stroke="#6366f1" />
              <Line type="monotone" dataKey="depression" stroke="#9333ea" />
              <CartesianGrid stroke="#ccc" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
            </LineChart>
          </Card>
        </div>

        {/* Feelings Thermometer & EVS */}
        <div className="grid grid-cols-2 gap-6">
          {/* Feelings Thermometer */}
          <Card className="p-6 flex flex-col items-center">
            <h3 className="font-bold mb-4">Feelings Thermometer</h3>
            <div className="relative w-10 h-64 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="absolute bottom-0 w-full bg-red-500"
                style={{ height: "40%" }}
              ></div>
            </div>
            <p className="mt-2 text-sm text-gray-600">Current Level: 40%</p>
          </Card>

          {/* Emotional Vital Signs (EVS) */}
          <Card className="p-6">
            <h3 className="font-bold mb-4">Emotional Vital Signs (EVS)</h3>
            <div className="space-y-4">
              <div>
                <p className="font-medium">Mood</p>
                <div className="w-full bg-gray-200 h-2 rounded">
                  <div className="bg-green-500 h-2 w-3/4 rounded"></div>
                </div>
              </div>
              <div>
                <p className="font-medium">Energy</p>
                <div className="w-full bg-gray-200 h-2 rounded">
                  <div className="bg-yellow-400 h-2 w-2/3 rounded"></div>
                </div>
              </div>
              <div>
                <p className="font-medium">Stress</p>
                <div className="w-full bg-gray-200 h-2 rounded">
                  <div className="bg-red-500 h-2 w-1/3 rounded"></div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
