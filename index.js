// HINTS:
// 1. Import express and axios
import e from "express";
import axios from "axios";

// 2. Create an express app and set the port number.
const app = e();
const port = 3000;
// 3. Use the public folder for static files.
app.use(e.static("public"))
// 4. When the user goes to the home page it should render the index.ejs file.
// 5. Use axios to get a random secret and pass it to index.ejs to display the
// secret and the username of the secret.
const API_URL = "https://secrets-api.appbrewery.com/random";

app.get("/", async (req, res) => {
    try {
        const data = await axios.get(API_URL)
        console.log(data);
        res.render("index.ejs", { secret: data.data.secret, user: data.data.username})
    } catch (error) {
        console.error("error");
    }
})


// 6. Listen on your predefined port and start the server.
app.listen(port, function () {
    console.log(`server run in port ${port}`);
})