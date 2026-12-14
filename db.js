const express = require("express");
const mysql = require("mysql2");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("."));


const connection = mysql.createConnection({
    host : "localhost",
    user : "root",
    password : "Gr@phika2026",
    database : "stms",
    // port : 3333
});

// Connect to Table
connection.connect((err) => {
    if (err) {
        console.log("MySQL connection failed:", err.message);
    } else {
        console.log("MySQL Connected!");
    }
});

app.get("/api/items", (req, res) => {
    let sql = "select * from stock_list";
    connection.query (sql, (err, result) => {
        if (err){
            console.log(err);
            return(res.json)({
                success : false,
                message : "Database Error"
            });
        }
        res.json(result);
    });
});

//Add Items
app.post("/additems", (req, res) => {
    const {item, unit, rate, qty, amt} = req.body;

    const insertSql = "INSERT INTO stock_list (item, unit, rate, qty, amt) Values (?, ?, ?, ?, ?)";

    connection.query(insertSql, [item, unit, rate, qty, amt], (insertErr, insertResult) => {
        if (insertErr){
            console.log(insertErr);
            return res.json({
                success : false, 
                message : "Couldn't Add Items!"
            });
        }
        res.json({
            success : true,
            message : "Added Successfully!"
        });
    });
});

//Update Items
app.post('/index', (req, res) => {
    const oldname = req.body.oldname;
    const newname = req.body.newname;
    const newunit = req.body.newunit;
    const newrate = req.body.newrate;
    const newqty = req.body.newqty;
    const newamt = req.body.newamt;

    const sql = " UPDATE stock_list SET item = ?, unit = ?, rate = ?, qty = ?, amt = ? WHERE item = ? ";

    connection.query(sql, [newname, newunit, newrate, newqty, newamt, oldname], (err, result) => {
        if (err){
            console.log(err);
            return res.status(500).send(err.message);
        }

        if(result.affectedRows === 0){
            return res.send("Item not found!");
        }

        res.send("<p>" + result.affectedRows + "item(s) updated successfully! : </p>");
    });
});


//Remove Items
app.post('/remove', (req, res) => {
    const item = req.body.item;

    const sql = " DELETE from stock_list WHERE item = ? ";

    connection.query(sql, [item], (err, result) => {
        if (err){
            console.log(err);
            return res.status(500).send(err.message);
        }

        if(result.affectedRows === 0){
            return res.send("Item not found!");
        }

        res.send("<p>" + result.affectedRows + "item(s) updated successfully! : </p>");
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});