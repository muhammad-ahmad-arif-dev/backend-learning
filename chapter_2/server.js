//the address of this server connected to the netwrork is:
// URL -> http://localhost:8383
// IP -> 127.0.0.1:8383
const express = require('express')
const app = express()
const PORT = 8383

let data = ['muhammad'];

// Middleware
app.use(express.json());

// HTTP VERBS (methods) and ROUTES (or paths)
// the method informs the nature of the request and the route is a further sub directory (basically we direct the request to the body of code to respond arppropriately, and those loaations and routes are called endpoints)


// Type 1 - Website endpoints (these endpoints are for sending back HTML and they typically comes when a use enter a url in a browser)

// CRUD-method create-post read-get update-put and delete-delete

app.get('/', (req, res) => {
  console.log('user requested the home page')
  res.send(`
    <body style="background:pink; color:blue;">
      <h1>DATA</h1>
      <p>${JSON.stringify(data)}</p>
      <a href="/dashboard">Dashboard</a>
    </body>
    <script>
      console.log('This is my script');
    </script>
  `);
});

app.get('/dashboard', (req, res) => {
  console.log('now i hit the /dashboard endpoint');
  res.send(`
    <body>
      <h1>dashboard</h1>
      <a href="/">Home</a>
    </body>
  `);

});


// Type 2 - API endpoints (non visual)

app.get('/api/data', (req, res) => {
  console.log('this one was for data');
  res.sendStatus(599).send(data);
});

app.post('/api/data', (req, res) => {
  // someone wants to create a user (for example when they click a sign up button)
  // the user click the signup button after entering there credentials, and their browser is wired up to send out a network request to the server to handle the action
  const newEntry = req.body;
  console.log(newEntry);
  data.push(newEntry.name);
  res.sendStatus(201);
});

app.delete('/api/data', (req, res) => {
  data.pop();
  console.log('we deleted the element at the end of the array');
  res.sendStatus(203);
});


app.listen(PORT, () => console.log(`Server has started on: ${PORT}`));