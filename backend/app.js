import express from "express";
import userRoutes from "./routes/userRoute.js"
import taskRoutes from "./routes/taskRoute.js"
import cors from "cors";
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors("*"))
app.get('/',(req, res) => {
    res.send("Api is live");
})

app.use('/api/user', userRoutes);
app.use('/api/tasks', taskRoutes);


export default app;