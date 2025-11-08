const express = require('express');
const morgan = require('morgan');
const app = express();
const usermodel = require('./models/user');
const db = require('./config/db');

app.set('view engine', 'ejs');
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/form', (req, res) => {
    console.log(req.body);
    res.send('Form Submitted');
})

app.get('/get-users', (req, res) => {
    usermodel.find({
        username: 'Aditya'
    }).then((data) => {
        res.send(data);
    })
})

app.get('/update-user', async (req, res) => {
    await usermodel.findOneAndUpdate({
        username: 'Aditya'
    },{
        email: 'abbbb@gmail.com'
    })
    res.send('Ho gaya hai')
})

app.get('/register', (req,res) => {
    res.render('register');
})

app.post('/register', async (req, res) => {
    const {username, email, password} = req.body;
    await usermodel.create({
        username: username,
        email: email,
        password: password
    })
    res.send('Ho gaya jao yaha se');
})

app.get('/', (req, res) => {
    res.render('index');
})
app.get('/about', (req, res) => {
    res.send('About Page');
})
app.listen(3000);