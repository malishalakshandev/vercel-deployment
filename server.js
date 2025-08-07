import express from "express";
const app = express();

app.get("/", (req, res) => {
    res.send("Subsribe to Malisha");
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});