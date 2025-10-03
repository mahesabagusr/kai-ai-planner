import express from 'express';
import userRouter from '@/routes/user-routes.js';
import cityRouter from '@/routes/city-routes.js';
import destinationRouter from '@/routes/destination-routes.js';
import hotelRouter from '@/routes/hotel-routes.js';
import stationRouter from '@/routes/station-routes.js';
import tripRouter from '@/routes/trip-routes.js';
import aiDistanceRouter from '@/routes/ai-distance-routes.js';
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

app.use("/api/users", userRouter);
app.use("/api/cities", cityRouter);
app.use("/api/destinations", destinationRouter);
app.use("/api/hotels", hotelRouter);
app.use("/api/stations", stationRouter);
app.use("/api/trips", tripRouter);
app.use("/api/ai-distance", aiDistanceRouter);

const port = config.port || 8080;

app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`);
});

