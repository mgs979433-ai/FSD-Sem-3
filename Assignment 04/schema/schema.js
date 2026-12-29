const { buildSchema } = require('graphql');

module.exports = buildSchema(`
  enum SeatClass { SLEEPER AC_3 AC_2 }
  enum BookingStatus { CONFIRMED CANCELLED }

  type Train {
    id: ID!
    trainNumber: String!
    name: String!
    source: String!
    destination: String!
    availableSeats: Int!
  }

  type Passenger {
    id: ID!
    name: String!
    age: Int!
    bookings: [Booking!]!
  }

  type Booking {
    pnr: String!
    train: Train!
    passenger: Passenger!
    seatClass: SeatClass!
    status: BookingStatus!
  }

  input BookingInput {
    trainId: ID!
    passengerId: ID!
    seatClass: SeatClass!
  }

  type Query {
    searchTrains(source: String!, destination: String!): [Train!]!
    bookingByPNR(pnr: String!): Booking
  }

  type Mutation {
    bookTicket(input: BookingInput!): Booking!
    cancelTicket(pnr: String!): Booking!
  }
`);