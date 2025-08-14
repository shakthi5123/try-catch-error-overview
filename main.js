import express from "express"
const app = express.json

app.use(express.json())

// Fake mission data
const missions = [{ id: 1, name: "Rescue Hostage"}]

//Route
app.get("/missions/:id", (req, res, next) => {
    try {
        const mission = missions.find(m => m.id == req.params.id)
        if(!mission) return next(new AppError("Mission not found", 404))
        res.json({success: true, mission})
    } catch (err) {
        next(err)
    }
})

// Error handler (The General)
app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Something went wrong"
    })
})


app.listen(3000, () => console.log("Military API running..."));


//Summary of Error Handling all togther

// try/catch = You personally handle the mistake right away.
// next(err) = You pass the problem to a higher officer.
// Error Middleware = The higher officer decides the official response.
// Custom Error = You send an official “military report” about what went wrong.