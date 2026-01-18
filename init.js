const mongoose = require('mongoose');

const Chat = require('./models/chat.js');

main().then(() =>{
    console.log("Connected to MongoDB");
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
};

let chats = [
{
    from: "Akash",
    to: "Ram",
    message: "Hello Ram",
    created_at: new Date()
},
{
    from: "Ram",
    to: "Akash",
    message: "Hello",
    created_at: new Date()
},
{
    from: "Alice",
    to: "Bob",
    message: "Hey, did you finish the assignment?",
    created_at: new Date()
},
{
    from: "Bob",
    to: "Alice",
    message: "Almost done, just checking the last part.",
    created_at: new Date()
},
{
    from: "Charlie",
    to: "Dave",
    message: "Wanna grab lunch?",
    created_at: new Date()
}
];

Chat.insertMany(chats).then(() => {
    console.log("Chats saved");
}).catch(err => console.log(err));

