// make a chat bar to type text
// Add a send button
// Once the button is pressed the message should display on the screen 
// and the timestampt and the message should go to the backend from where it should store in database
// 
import express from 'express'
import cors from 'cors'
import { Message } from './database/database'

enum Codes {
    Succeed = 200,
    Redirect = 307,
    BadRequest = 400,
    Unauthorized = 401,
    ServerError = 500

}

const app = express();
const PORT = 3000;

app.use(express.json(), cors());

app.post('/', (req, res) => {
    const { content, timestamp, userId} = req.body;
    if (content && timestamp && userId) {
        Message.create({
            content,
            timestamp,
            userId
        })
        .then(() => {
            res.status(Codes.Succeed).json({msg: "Message Added"})
            return;
        })
        .catch((err) => {
            res.status(Codes.BadRequest).json({msg:"Error occured", err})
        })
    }

    
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});