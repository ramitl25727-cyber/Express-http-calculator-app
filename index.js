const express = require("express");
const app = express();

app.use(express.json());


app.get("/", function (req, res) {
    res.sendFile(__dirname + "/index.html");
});

app.post("/sum", function (req, res) {
    console.log(req.headers);
    console.log(req.body);
    const a = parseInt(req.body.a);
    const b = parseInt(req.body.b);
    const sum = a + b;
    res.json({
        ans: sum,
    });
});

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