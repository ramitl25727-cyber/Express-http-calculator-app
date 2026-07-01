const express = require("express");
const app = express();

let requestCount = 0;

//this should be above middleware so that when request count is called 
// request count doesn't increase
app.get("/requestCount", function(req,res){
    res.send({
        requestCount
    })
})
app.use(middleware);
app.use(express.json());

function middleware(req,res,next){
    requestCount++;
    next();
}

app.get("/", function (req, res) {
    res.sendFile(__dirname + "/index.html");
});

app.post("/sum", function (req, res) {

    const a = parseInt(req.body.a);
    const b = parseInt(req.body.b);
    const sum = a + b;
    res.json({
        ans: sum,
    });
});

app.get("/multiply" , function(req,res){
    const a = parseInt(req.body.a);
    const b = parseInt(req.body.b);
    const mul = a*b;
    res.json({
        ans : mul
    })
})

app.get("/status" , function(req,res) {
    res.send("up");
})

app.listen(3002);

//http://localhost:3002/add?x=2&y=3

// app.get("/add", (req, res) => {
//     const x = parseInt(req.query.x);
//     const y = parseInt(req.query.y);
//     const sum = x + y;
//     res.json({
//         ans : sum
//     })
// });

//http://localhost:3002/sum/1/200

// app.get("/sum/:a/:b" , (req, res) => {
//     const a = parseInt(req.params.a);
//     const b = parseInt(req.params.b);
//     const sum = a + b;
//     res.json({
//         ans : sum
//     })
// })

// app.get("mul/:a/:b" , (req, res) => {
//     const a = parseInt(req.params.a);
//     const b = parseInt(req.params.b);
//     const mul = a * b;
//     res.json({
//         ans : mul
//     })
// })