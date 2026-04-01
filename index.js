//npm init -y
//npm i express body-parser axios ejs nodemon
import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 3000;
const API_URL = "https://v2.jokeapi.dev/joke/";


app.use(express.static("public"));


app.use(bodyParser.urlencoded({ extended: true }));


app.get("/", (req, res) => {
    res.render("index.ejs");
});


app.get("/about", (req, res) => {
    res.render("about.ejs");
});


app.post("/submit", async (req, res) => {

    //If req.body exist then const = req.body... // Else const = "..."
    const category = req.body.category || "Any";
    const blacklist = req.body.blacklist || "";
    const lang = req.body.lang || "en";

    try {
        //Get joke from public API
        const result = await axios.get(API_URL + category + "?lang=" + lang + "&blacklistFlags=" + blacklist);

        //Analisys if joke is divided
        if(result.data.type === "twopart") {
            var joke = "- " + result.data.setup + "<br><br>- " + result.data.delivery;
        } else {
            var joke = result.data.joke;
        }
        
        res.render("joke.ejs", {
            user: req.body.name,
            content: joke, 
        });
    } catch (error) {
        res.render("joke.ejs", {
        user: req.body.name,
        error: error.message,
        text: "No jokes that match your criteria.",
    });
  }

})

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});