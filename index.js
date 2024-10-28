const express = require("express");
const mongoose = require("mongoose");
const dev = require("./routers/dev");
const user = require("./routers/user");
const authRoutes = require("./routers/auth");
const jobOffer = require("./routers/jobOffer");
const applicationRoutes = require("./routers/application");
const reserveApplicationRoutes = require("./routers/reserveApplications");
const acceptedApplicationRoutes = require("./routers/acceptedApplications");

const cors = require("cors");

require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(cors());

mongoose
    .connect(process.env.MONGODB_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error("MongoDB connection error:", err));

app.use("/api/dev", dev);
app.use("/api/user", user);
app.use("/api/auth", authRoutes);
app.use("/api/jobOffer", jobOffer);
app.use("/api/application", applicationRoutes);
app.use("/api/reserve-application", reserveApplicationRoutes);
app.use("/api/accepted-application", acceptedApplicationRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
