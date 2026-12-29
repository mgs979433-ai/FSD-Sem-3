const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../app');

test('railway GraphQL booking lifecycle', async () => {
  const server = createApp().listen(0);
  await new Promise(resolve => server.once('listening', resolve));
  const url = `http://127.0.0.1:${server.address().port}/graphql`;
  async function query(query, variables) {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables })
    });
    return response.json();
  }
  try {
    const page = await fetch(url, { headers: { Accept: 'text/html' } });
    assert.match(await page.text(), /GraphiQL/);
    const search = 'query { searchTrains(source:"Mumbai", destination:"Delhi") { id availableSeats } }';
    assert.equal((await query(search)).data.searchTrains[0].availableSeats, 2);
    const existing = await query('query { bookingByPNR(pnr:"PNR1001") { pnr train { name } passenger { name bookings { pnr } } } }');
    assert.equal(existing.data.bookingByPNR.passenger.bookings[0].pnr, 'PNR1001');
    const book = 'mutation($input: BookingInput!) { bookTicket(input:$input) { pnr status seatClass train { id availableSeats } passenger { id } } }';
    const input = { trainId: 'T1', passengerId: 'P2', seatClass: 'AC_2' };
    const booked = (await query(book, { input })).data.bookTicket;
    assert.equal(booked.train.availableSeats, 1);
    assert.equal(booked.passenger.id, 'P2');
    assert.equal((await query(search)).data.searchTrains[0].availableSeats, 1);
    const cancel = 'mutation($pnr: String!) { cancelTicket(pnr:$pnr) { pnr status train { availableSeats } } }';
    const cancelled = (await query(cancel, { pnr: booked.pnr })).data.cancelTicket;
    assert.equal(cancelled.status, 'CANCELLED');
    assert.equal(cancelled.train.availableSeats, 2);
    assert.match((await query(cancel, { pnr: booked.pnr })).errors[0].message, /already cancelled/);
    assert.match((await query(book, { input: { ...input, trainId: 'T2' } })).errors[0].message, /No seats/);
    assert.match((await query(cancel, { pnr: 'bad' })).errors[0].message, /Invalid PNR/);
    assert.match((await query(cancel, { pnr: 'PNR9999' })).errors[0].message, /not found/);
    assert.ok((await query(book, { input: { ...input, seatClass: 'INVALID' } })).errors);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});