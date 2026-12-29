const { randomBytes } = require('node:crypto');

function createResolvers(db) {
  function findBooking(pnr) {
    const value = pnr.trim().toUpperCase();
    if (!/^PNR[A-Z0-9]{4,12}$/.test(value)) throw new Error('Invalid PNR format.');
    const booking = db.bookings.find(item => item.pnr === value);
    if (!booking) throw new Error('Booking not found.');
    return booking;
  }

  // Resolve relationships lazily so nested passenger bookings can be queried.
  function bookingView(booking) {
    return {
      pnr: booking.pnr,
      seatClass: booking.seatClass,
      status: booking.status,
      train: () => db.trains.find(train => train.id === booking.trainId),
      passenger: () => passengerView(db.passengers.find(person => person.id === booking.passengerId))
    };
  }

  function passengerView(person) {
    return {
      ...person,
      bookings: () => db.bookings.filter(item => item.passengerId === person.id).map(bookingView)
    };
  }

  return {
    searchTrains({ source, destination }) {
      const from = source.trim().toLowerCase();
      const to = destination.trim().toLowerCase();
      if (!from || !to || from === to) throw new Error('Provide different, nonempty source and destination.');
      return db.trains.filter(train =>
        train.source.toLowerCase() === from &&
        train.destination.toLowerCase() === to &&
        train.availableSeats > 0
      );
    },
    bookingByPNR({ pnr }) {
      return bookingView(findBooking(pnr));
    },
    bookTicket({ input }) {
      const train = db.trains.find(item => item.id === input.trainId);
      const passenger = db.passengers.find(item => item.id === input.passengerId);
      if (!train) throw new Error('Train not found.');
      if (!passenger) throw new Error('Passenger not found.');
      if (train.availableSeats <= 0) throw new Error('No seats available on this train.');
      let pnr;
      do {
        pnr = 'PNR' + randomBytes(5).toString('hex').toUpperCase();
      } while (db.bookings.some(item => item.pnr === pnr));
      const booking = { pnr, trainId: train.id, passengerId: passenger.id, seatClass: input.seatClass, status: 'CONFIRMED' };
      // No asynchronous work occurs between the seat check and the decrement.
      train.availableSeats -= 1;
      db.bookings.push(booking);
      return bookingView(booking);
    },
    cancelTicket({ pnr }) {
      const booking = findBooking(pnr);
      if (booking.status === 'CANCELLED') throw new Error('Booking is already cancelled.');
      const train = db.trains.find(item => item.id === booking.trainId);
      booking.status = 'CANCELLED';
      train.availableSeats += 1;
      return bookingView(booking);
    }
  };
}

module.exports = { createResolvers };