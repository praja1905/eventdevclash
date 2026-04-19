const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const authRoutes = require("./routes/authRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// ROUTES - All working
app.use("/api/auth", authRoutes);
app.use("/api/verification", require("./routes/verificationRoutes"));
app.use("/api/company-verification", require("./routes/companyVerificationRoutes"));
app.use("/api/identity-claim", require("./routes/identityClaimRoutes"));
app.use("/api/network", require("./routes/networkRoutes"));
app.use("/api/companies", require("./routes/companyRoutes"));
app.use("/api/events", require("./routes/eventRoutes"));
app.use("/api/promotions", require("./routes/promotionRoutes"));

app.get('/', (req, res) => {
  res.send('EventDevClash Backend Running 🚀');
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected ✅');
    app.listen(process.env.PORT || 5000, () => {
      console.log('Server running on port ' + (process.env.PORT || 5000));
    });
  })
  .catch(err => console.log(err));