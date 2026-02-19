import { createServer } from "./server";


const PORT = process.env.PORT || 3002;

const app = createServer();

app.listen(PORT, () => {
  console.log(`User service is running on port ${PORT}`);
});