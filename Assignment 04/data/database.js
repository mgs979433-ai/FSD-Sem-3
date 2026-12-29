// In-memory data is reset on server restart. Seats reflect existing bookings.
function createDatabase() {
  return {
    trains: [
      { id: 'T1', trainNumber: '12951', name: 'Rajdhani Express', source: 'Mumbai', destination: 'Delhi', availableSeats: 2 },
      { id: 'T2', trainNumber: '12002', name: 'Shatabdi Express', source: 'Delhi', destination: 'Bhopal', availableSeats: 0 },
      { id: 'T3', trainNumber: '12123', name: 'Deccan Queen', source: 'Mumbai', destination: 'Pune', availableSeats: 5 }
    ],
    passengers: [
      { id: 'P1', name: 'Aisha Khan', age: 22 },
      { id: 'P2', name: 'Rahul Sharma', age: 24 }
    ],
    bookings: [
      { pnr: 'PNR1001', trainId: 'T1', passengerId: 'P1', seatClass: 'AC_3', status: 'CONFIRMED' }
    ]
  };
}

module.exports = { createDatabase };