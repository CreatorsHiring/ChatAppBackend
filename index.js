const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');
const port = 3000;
const Chat = require('./models/chat.js');

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

main().then(() =>{
    console.log("Connected to MongoDB");
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

app.get('/', (req, res) => {
    res.send('working.....');
});

app.get('/chats', async (req,res) => {
    let chats = await Chat.find();
    res.render('index.ejs', {chats});
});

app.get('/chats/new', (req,res) =>{
    res.render('newChat.ejs');
});

app.post('/chats', (req,res) =>{
    let {from, to, message} = req.body;
    let chat = new Chat({
        from: from,
        to: to,
        message: message,
        created_at: new Date()
    });
    chat.save().then(() => {
        console.log("Chat saved");
    }).catch(err => console.log(err));
    res.redirect('/chats');
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});

