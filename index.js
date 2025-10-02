import express from 'express';
import userRouter from '@/routes/user-routes.js';
import cookieParser from 'cookie-parser';
import { config } from '@/helpers/infra/global_config.js';
import cors from 'cors'

const app = express();

// const corsOptions = {
//   origin: ["http://localhost:5173", "https://jaga-kota.xianly.cloud"],
//   methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE"],
//   credentials: true,
//   allowedHeaders: ["Content-Type", "Authorization"],
// };

app.use(cors());

// app.options('*', cors(corsOptions));

app.use(cookieParser());
app.use(express.json());

app.use("/api/v1/users", userRouter);

const port = config.port || 8080;

app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`);
});

