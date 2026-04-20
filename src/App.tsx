import React, { useState, useEffect } from 'react';
import { Users, Bell, ChevronRight, Info } from 'lucide-react';

export default function App() {
  const [medications, setMedications] = useState([
    {
      id: 1,
      name: 'Aspirin',
      dosage: '1 Pill • Heart Health',
      time: '08:00 AM',
      taken: false,
    },
    {
      id: 2,
      name: 'Vitamin D',
      dosage: '1 Pill • Supplement',
      time: '09:00 AM',
      taken: true,
    },
    {
      id: 3,
      name: 'Losartan',
      dosage: '2 Pills • Blood Pressure',
      time: '06:00 PM',
      taken: false,
    },
  ]);

  const [greeting, setGreeting] = useState('Good Morning');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  const toggleStatus = (id: number) => {
    setMedications((meds) =>
      meds.map((m) => (m.id === id ? { ...m, taken: !m.taken } : m))
    );
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] text-gray-900 font-sans pb-12 selection:bg-blue-200">
      {/* Header Area */}
      <header className="bg-white px-5 sm:px-8 py-8 rounded-b-[2.5rem] shadow-sm mb-8 relative border-b-4 border-gray-100">
        <div className="flex justify-between items-start">
          <div className="max-w-[70%]">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#111827] leading-tight">
              {greeting}
            </h1>
            <p className="text-2xl text-gray-600 mt-3 font-semibold">
              You have {medications.filter((m) => !m.taken).length} medications
              left today.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <button
              className="flex flex-col items-center justify-center p-4 bg-teal-50 text-teal-800 rounded-3xl shadow-sm border-2 border-teal-100 hover:bg-teal-100 transition-colors active:scale-95"
              aria-label="Family Access Options"
            >
              <Users size={36} strokeWidth={2.5} />
              <span className="text-base font-bold mt-2 tracking-wide">
                Family
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="px-5 sm:px-8 max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8 px-1">
          <h2 className="text-3xl font-extrabold text-gray-800">
            Daily Schedule
          </h2>
          <button
            className="flex items-center gap-3 px-5 py-3 bg-blue-100 text-blue-900 rounded-full font-bold text-xl hover:bg-blue-200 active:bg-blue-300 transition-colors"
            aria-label="Reminder Settings"
          >
            <Bell size={24} strokeWidth={2.5} />
            Reminders
          </button>
        </div>

        <div className="space-y-8">
          {medications.map((med) => (
            <div
              key={med.id}
              className={`bg-white rounded-[2.5rem] p-6 sm:p-8 shadow-sm border-[3px] transition-colors duration-300 ${
                med.taken
                  ? 'border-green-400 bg-green-50/50'
                  : 'border-gray-200'
              }`}
            >
              {/* Medicine Name and Dosage */}
              <div className="flex items-center gap-5 sm:gap-6 mb-6">
                <div className="text-6xl bg-gray-50 aspect-square h-24 w-24 flex items-center justify-center rounded-3xl shadow-sm border-2 border-gray-100 shrink-0 select-none">
                  💊
                </div>
                <div>
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2">
                    {med.name}
                  </h3>
                  <p className="text-xl sm:text-2xl text-gray-600 font-bold">
                    {med.dosage}
                  </p>
                </div>
              </div>

              {/* Time */}
              <div
                className={`flex items-center gap-4 mb-8 p-5 rounded-3xl border-2 ${
                  med.taken
                    ? 'bg-green-100/50 border-green-200'
                    : 'bg-yellow-50 border-yellow-200 text-yellow-900'
                }`}
              >
                <span className="text-4xl select-none">⏰</span>
                <span className="text-2xl sm:text-3xl font-bold">
                  {med.time}
                </span>
                <div className="ml-auto">
                  {med.taken ? (
                    <span className="text-xl font-bold text-green-700 bg-white px-4 py-2 rounded-xl border-2 border-green-200 shadow-sm">
                      Done
                    </span>
                  ) : (
                    <span className="text-xl font-bold text-yellow-800 bg-white px-4 py-2 rounded-xl border-2 border-yellow-200 shadow-sm">
                      Upcoming
                    </span>
                  )}
                </div>
              </div>

              {/* Action Button */}
              {med.taken ? (
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-full py-6 rounded-[2rem] bg-green-100 border-4 border-green-400 text-green-900 text-3xl font-extrabold flex items-center justify-center gap-4 shadow-sm select-none">
                    <span className="text-4xl drop-shadow-sm">✅</span>
                    TAKEN
                  </div>
                  <button
                    onClick={() => toggleStatus(med.id)}
                    className="w-full sm:w-auto px-8 py-6 rounded-[2rem] bg-white border-4 border-gray-300 text-gray-700 text-2xl font-extrabold shadow-sm hover:bg-gray-50 active:bg-gray-100 active:scale-95 transition-all whitespace-nowrap"
                    aria-label={`Undo taking ${med.name}`}
                  >
                    <span className="text-2xl mr-3 select-none">❌</span>
                    Undo
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => toggleStatus(med.id)}
                  className="w-full py-8 rounded-[2rem] bg-[#005EC4] hover:bg-[#004EA6] text-white text-3xl sm:text-4xl font-extrabold flex items-center justify-center gap-5 shadow-[0_12px_24px_rgba(0,94,196,0.3)] active:translate-y-2 active:shadow-[0_4px_8px_rgba(0,94,196,0.3)] transition-all"
                  aria-label={`Mark ${med.name} as taken`}
                >
                  TAP WHEN TAKEN
                </button>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
