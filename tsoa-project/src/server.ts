// src/server.ts
import { app } from "./app";
import { connectDB } from "./db/connection";

const port = process.env.PORT || 3000;

async function startServer() {
  try {
    await connectDB("mongodb://localhost:27017/esg-topics-tracker");
    app.listen(port, () =>
      console.log(`Example app listening at http://localhost:${port}`)
    );
  } catch (error) {
    console.log(error);
  }
}

startServer();
