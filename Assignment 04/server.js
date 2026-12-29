require('dotenv').config({ quiet: true });
const { createApp } = require('./app');

if (require.main === module) {
  const port = Number(process.env.PORT || 4000);
  createApp().listen(port, () => console.log(`GraphiQL running at http://localhost:${port}/graphql`));
}