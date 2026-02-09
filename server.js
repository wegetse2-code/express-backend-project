const express =require('express');
const errorHandler= require('./middleware/errorHandler');
const apiRoutes = require ("./routes/index")
const app =express();

app.use(express.json()); // post ስጠቀም ነው ይሄንን ኮድ የምጠቀመው
app.use(errorHandler);
app.get("/" , (req, res) => {
    console.log(req);
    res.send("Hello world");
});

app.use("/api", apiRoutes);

app.listen(3000, () =>{
    console.log('Server is running on port 3000')
})