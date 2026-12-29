const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const schema = require('./schema/schema');
const { createDatabase } = require('./data/database');
const { createResolvers } = require('./resolvers/resolvers');

function createApp() {
  const app = express();
  const db = createDatabase();
  app.use('/graphql', graphqlHTTP({
    schema,
    rootValue: createResolvers(db),
    graphiql: true
  }));
  return app;
}

module.exports = { createApp };