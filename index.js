const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');
const port = 3000;
const Chat = require('./models/chat.js');
const ExpressError = require("./ExpressError.js");
const methodOverride = require('method-override');

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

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

app.get('/chats/:id/edit', async (req,res) => {
    let chat = await Chat.findById(req.params.id);
    res.render('edit.ejs', {chat});
});

//show route for testing 
app.get('/chats/:id', async (req,res,next) => {
    let {id} = req.params;
    let chat = await Chat.findById(id);
    if(!chat){
        next(new ExpressError(404, "Chat Not Found"));
    }
    res.render('edit.ejs', {chat});
});

app.put('/chats/:id', async (req,res) =>{
    let {id} = req.params;
    let {message : newMessage} = req.body;
    await Chat.findByIdAndUpdate(id, {message: newMessage});
    res.redirect('/chats');
});

app.delete('/chats/:id', async (req,res) =>{
    let {id} = req.params;
    await Chat.findByIdAndDelete(id);
    res.redirect('/chats');
});

app.use((err, req, res, next) => {
    let {status = 404, message = "Something Went Wrong"} = err;
    res.status(status).send(message);
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});

