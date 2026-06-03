const express = require("express");

const app = express();
const port = 3000

app.get("/", async(req, res)=> {
    res.send("This endpoint works")
});

app.get("/squarenumber/:num", async(req, res)=>{
    let x = req.params.num;
    if (isNaN(x)){
        next(new Error("Input not a number "));
        return;
    }
{}    res.json({"square":x*x});
})

app.get('/cubenumber/:num', async (req, res,next) => {
    let x = req.params.num;
    if(isNaN(x)){
        const err = new Error("Invalid input");
        err.statusCode =400;
        err.details = "The input must be a number";
        next(err);
    }else{
        res.json({"cuber":x*x*x});
    }
});

// GET endpoint
app.get('/getelementatindex/:mystr/:idx', async (req, res, next) => {
    let mystr = req.params.mystr;
    let idx = req.params.idx;
    if (idx<=mystr.length) {
        let chatrAtIdx = mystr.charAt(idx-1);
        res.json({"Element at index":chatrAtIdx})
    } else {
        next( new Error("Index greater than string length"))
    }
});


app.use((err, req, res, next)=>{
    err.statusCode = err.statucsCode || 500;
    err.status = err.status || "Error";

    console.log(err.stack);

    res.status(err.statusCode).json({
        status: err.status,
        message: err.message
    });
});

app.listen(port, ()=>{
    console.log(`Server is running on http://localhost:${port}`);
});