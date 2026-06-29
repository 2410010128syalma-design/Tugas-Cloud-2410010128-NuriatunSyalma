const express = require("express");
const path = require("path");

const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.render("profile", {
        nama: "Nuriatun Syalma",
        npm: "2410010128",
        prodi: "Teknik Informatika",
        fakultas: "Fakultas Teknologi Informasi",
        universitas: "Universitas Islam Kalimantan Muhammad Arsyad Al-Banjari",
        email: "nuriatunsyalma@gmail.com",
        hobi: "Membaca dan Memasak"
    });
});


app.listen(3000, () => {
    console.log("Server berjalan di port 3000");
});