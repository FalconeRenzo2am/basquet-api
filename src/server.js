// Arranque local (npm run dev / npm start). En Vercel se usa api/index.js.
const app = require("./app");

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`API escuchando en http://localhost:${port}`);
});
