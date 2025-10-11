"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// make a chat bar to type text
// Add a send button
// Once the button is pressed the message should display on the screen 
// and the timestampt and the message should go to the backend from where it should store in database
// 
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const database_1 = require("./database/database");
var Codes;
(function (Codes) {
    Codes[Codes["Succeed"] = 200] = "Succeed";
    Codes[Codes["Redirect"] = 307] = "Redirect";
    Codes[Codes["BadRequest"] = 400] = "BadRequest";
    Codes[Codes["Unauthorized"] = 401] = "Unauthorized";
    Codes[Codes["ServerError"] = 500] = "ServerError";
})(Codes || (Codes = {}));
const app = (0, express_1.default)();
const PORT = 3000;
app.use(express_1.default.json(), (0, cors_1.default)());
app.post('/', (req, res) => {
    const { content, timestamp, userId } = req.body;
    if (content && timestamp && userId) {
        database_1.Message.create({
            content,
            timestamp,
            userId
        })
            .then(() => {
            res.status(Codes.Succeed).json({ msg: "Message Added" });
            return;
        })
            .catch((err) => {
            res.status(Codes.BadRequest).json({ msg: "Error occured", err });
        });
    }
});
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});
//# sourceMappingURL=server.js.map