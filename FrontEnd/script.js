const chat = document.getElementById("chat");
const send = document.getElementById("send");
const messageTab = document.querySelector(".allMessages");
const userId = 1;
const time  = new Date();

send.addEventListener('click', () => {
    const chatInput = chat.value;
    fetch("http://localhost:3000", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(
            {
                "content" : chatInput,
                "userId": userId,
                "timestamp": `${time.getHours()}:${time.getMinutes()}:${time.getSeconds()}`

            }
        )
    })
    .then((response) => response.json())
    .then((data) => console.log(data.msg))
    .then(() => {
        const newDiv = document.createElement("div")
        newDiv.innerText = chatInput;
        messageTab.appendChild(newDiv)
    } )
    .catch((err) => {
        console.log(err.msg)
        window.alert("Message did not sent");
    })
})

chat.addEventListener('keypress', (e) => {
    if (e.key === "Enter") {
        e.preventDefault()
        send.click();
    }
})