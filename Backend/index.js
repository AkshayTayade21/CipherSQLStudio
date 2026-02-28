import express from 'express';
import assignmentRoutes from './src/routes/assignment.routes.js';
import dotenv from 'dotenv';
import cors from 'cors';
import connectMongo from "./src/config/mongo.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


app.use('/assignments',assignmentRoutes);

connectMongo();

app.listen(process.env.PORT,()=>{
  console.log('Server is running');
})
