import React, { useEffect, useState } from "react";

interface Passenger {
  fullName: string;
  email: string;
  mobile: string;
  dob: string;
  tripType: string;
  from: string;
  to: string;
  passengers: string;
  travelClass: string;
}

const PassengersDetails: React.FC = () => {
  const [passengers, setPassengers] = useState<Passenger[]>([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("passengers") || "[]");
    setPassengers(stored);
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Passenger Bookings</h1>

      {passengers.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow-md">
            <thead className="bg-blue-700 text-white">
              <tr>
                <th className="py-2 px-4">Full Name</th>
                <th className="py-2 px-4">Email</th>
                <th className="py-2 px-4">Mobile</th>
                <th className="py-2 px-4">DOB</th>
                <th className="py-2 px-4">Trip Type</th>
                <th className="py-2 px-4">From</th>
                <th className="py-2 px-4">To</th>
                <th className="py-2 px-4">Passengers</th>
                <th className="py-2 px-4">Class</th>
              </tr>
            </thead>
            <tbody>
              {passengers.map((p, index) => (
                <tr key={index} className="border-b">
                  <td className="py-2 px-4">{p.fullName}</td>
                  <td className="py-2 px-4">{p.email}</td>
                  <td className="py-2 px-4">{p.mobile}</td>
                  <td className="py-2 px-4">{p.dob}</td>
                  <td className="py-2 px-4">{p.tripType}</td>
                  <td className="py-2 px-4">{p.from}</td>
                  <td className="py-2 px-4">{p.to}</td>
                  <td className="py-2 px-4">{p.passengers}</td>
                  <td className="py-2 px-4">{p.travelClass}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PassengersDetails;
