import dotenv from "dotenv";
import app from "./app.js";
import connectToDb from "./config/dbConfig.js";

dotenv.config();
const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
    console.log(`Server successfully running on ${PORT}`);
    try {
        await connectToDb();
    } catch (err) {
        console.error("Failed to connect to DB:", err);
    }
});
