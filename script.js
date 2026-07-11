// ======================================
// AI ChatBot v2
// Part 1
// ======================================

// ---------- Elements ----------

const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

const menuBtn = document.getElementById("menuBtn");
const closeSidebar = document.getElementById("closeSidebar");

const newChatBtn = document.getElementById("newChatBtn");

const chatList = document.getElementById("chatList");

const messages = document.getElementById("messages");

const sendBtn = document.getElementById("sendBtn");

const userInput = document.getElementById("userInput");

const chatTitle = document.getElementById("chatTitle");

// ---------- Data ----------

let chats =
JSON.parse(localStorage.getItem("aiChats")) || [];

let currentChat = 0;

// ---------- Save ----------

function saveChats(){

    localStorage.setItem(
        "aiChats",
        JSON.stringify(chats)
    );

}

// ---------- Sidebar ----------

function openSidebar(){

    sidebar.classList.add("active");

    overlay.classList.add("active");

}

function closeMenu(){

    sidebar.classList.remove("active");

    overlay.classList.remove("active");

}

menuBtn.onclick = openSidebar;

closeSidebar.onclick = closeMenu;

overlay.onclick = closeMenu;

// ---------- Toast ----------

function toast(text){

    const t=document.createElement("div");

    t.className="toast";

    t.innerText=text;

    document.body.appendChild(t);

    setTimeout(()=>{

        t.remove();

    },2000);

}

// ---------- Create Chat ----------

function createChat(){

    const chat={

        title:"Chat "+(chats.length+1),

        messages:[]

    };

    chats.unshift(chat);

    currentChat=0;

    saveChats();

    renderChatList();

    renderMessages();

}

// ---------- Button ----------

newChatBtn.addEventListener(

"click",

()=>{

createChat();

toast("New Chat Created");

}

);

// ---------- Sidebar List ----------

// ---------- Sidebar List ----------

function renderChatList(){

    chatList.innerHTML = "";

    chats.forEach((chat,index)=>{

        const li = document.createElement("li");

        if(index===currentChat){

            li.classList.add("active");

        }

        li.innerHTML = `

        <span class="chat-name">💬 ${chat.title}</span>

        <div class="chat-actions">

            <button class="rename-btn">
                ✏️
            </button>

            <button class="delete-btn">
                🗑️
            </button>

        </div>

        `;

        // Open Chat
        li.querySelector(".chat-name").onclick = ()=>{

            currentChat=index;

            renderChatList();

            renderMessages();

            closeMenu();

        };

        // Rename Chat
        li.querySelector(".rename-btn").onclick=(e)=>{

            e.stopPropagation();

            let name=prompt("Rename Chat",chat.title);

            if(name && name.trim()!=""){

                chat.title=name.trim();

                saveChats();

                renderChatList();

                toast("Chat Renamed");

            }

        };

        // Delete Chat
        li.querySelector(".delete-btn").onclick=(e)=>{

            e.stopPropagation();

            if(confirm("Delete this chat?")){

                chats.splice(index,1);

                if(chats.length===0){

                    createChat();

                }

                currentChat=0;

                saveChats();

                renderChatList();

                renderMessages();

                toast("Chat Deleted");

            }

        };

        chatList.appendChild(li);

    });

}

// ---------- Start ----------

if(chats.length===0){

    createChat();

}else{

    renderChatList();

}

// ======================================
// Part 2
// Messages
// ======================================

// Format Time
function getTime() {

    const now = new Date();

    return now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

}

// Typing Animation
function showTyping() {

    const typing = document.createElement("div");

    typing.className = "message bot";

    typing.id = "typing";

    typing.innerHTML = `
    
    <div class="avatar-box">
        AI
    </div>

    <div class="bubble">

        <div class="typing">

            <span></span>
            <span></span>
            <span></span>

        </div>

    </div>

    `;

    messages.appendChild(typing);

    messages.scrollTop = messages.scrollHeight;

}

// Remove Typing

function removeTyping() {

    const t = document.getElementById("typing");

    if (t) {

        t.remove();

    }

}

// Create Message

function createMessage(sender,text,time){

    const div=document.createElement("div");

    div.className=`message ${sender}`;

    if(sender==="user"){

        div.innerHTML=`

        <div class="bubble">

            ${text}

            <div class="time">${time}</div>

        </div>

        <div class="avatar-box">

            You

        </div>

        `;

    }

    else{

        div.innerHTML=`

        <div class="avatar-box">

            AI

        </div>

        <div class="bubble">

            ${text}

            <div class="time">${time}</div>

            <div class="actions">

                <button class="copy-btn">

                    📋

                </button>

                <button class="like-btn">

                    👍

                </button>

                <button class="dislike-btn">

                    👎

                </button>

            </div>

        </div>

        `;

    }

    messages.appendChild(div);

    // Button Events

    const copy=div.querySelector(".copy-btn");

    const like=div.querySelector(".like-btn");

    const dislike=div.querySelector(".dislike-btn");

    if(copy){

        copy.onclick=()=>copyMessage(text);

    }

    if(like){

        like.onclick=likeMessage;

    }

    if(dislike){

        dislike.onclick=dislikeMessage;

    }

}

// Render Messages

function renderMessages() {

    messages.innerHTML = "";

    if (!chats[currentChat]) return;

    chatTitle.innerText = chats[currentChat].title;

    chats[currentChat].messages.forEach(msg => {

        createMessage(

            msg.sender,

            msg.text,

            msg.time

        );

    });

    messages.scrollTop = messages.scrollHeight;

}

// ======================================
// Part 3
// Send Message & AI
// ======================================

// ---------- Rule Based Responses ----------

const botReplies = {
    create: "rohit kumar is my boss",

    hello: "Hello! 👋 How can I help you today?",

    hi: "Hi! Nice to meet you 😊",

    hey: "Hey! What can I do for you?",

    html: "HTML is the structure of every web page.",

    css: "CSS is used to make websites beautiful and responsive.",

    javascript: "JavaScript makes websites interactive.",

    js: "JavaScript makes websites interactive.",

    python: "Python is a powerful language used for AI, automation and web development.",

    react: "React is a JavaScript library for building user interfaces.",

    chatbot: "I'm currently a rule-based chatbot. Soon I'll become a real AI assistant!",

    who: "I'm your AI ChatBot assistant 🤖",

    name: "I'm BLACKHOLE AI.",

    thanks: "You're welcome! 😊",

    bye: "Goodbye! Have a great day! 👋"

};

// ---------- AI Response ----------

function getBotReply(message){

    message = message.toLowerCase();

    for(let key in botReplies){

        if(message.includes(key)){

            return botReplies[key];

        }

    }

    return "Sorry, I don't know that yet. I'll become smarter soon! 😊";

}

// ---------- Send Message ----------

function sendMessage(){

    const text = userInput.value.trim();

    if(text==="") return;

    const time = getTime();

    // Save User Message

    chats[currentChat].messages.push({

        sender:"user",

        text:text,

        time:time

    });

    saveChats();

    renderMessages();

    userInput.value="";

    showTyping();

    // AI Reply

    setTimeout(()=>{

        removeTyping();

        const reply = getBotReply(text);

        chats[currentChat].messages.push({

            sender:"bot",

            text:reply,

            time:getTime()

        });

        saveChats();

        renderMessages();

    },1000);

}

// ---------- Button ----------

sendBtn.addEventListener(

"click",

sendMessage

);

// ---------- Enter Key ----------

userInput.addEventListener(

"keydown",

function(e){

    if(e.key==="Enter"){

        e.preventDefault();

        sendMessage();

    }

});
// ======================================
// Part 4
// Extra Features
// ======================================

// Copy Message

function copyMessage(text){

    navigator.clipboard.writeText(text);

    toast("Copied");

}

// Like

function likeMessage(){

    toast("Thanks for your feedback 👍");

}

// Dislike

function dislikeMessage(){

    toast("Feedback received 👎");

}


// ======================================
// Part 5
// Final Features
// ======================================

// ---------- Welcome Message ----------

function addWelcomeMessage(){

    if(chats[currentChat].messages.length===0){

        chats[currentChat].messages.push({

            sender:"bot",

            text:"👋 Hello! I'm your AI ChatBot.\n\nAsk me anything about HTML, CSS, JavaScript, Python and more.",

            time:getTime()

        });

        saveChats();

    }

}

const originalCreateChat=createChat;

createChat=function(){

    originalCreateChat();

    addWelcomeMessage();

    renderMessages();

}

// ---------- Search Chats ----------

function searchChats(keyword){

    keyword=keyword.toLowerCase();

    const items=document.querySelectorAll("#chatList li");

    items.forEach(item=>{

        if(item.innerText.toLowerCase().includes(keyword)){

            item.style.display="flex";

        }else{

            item.style.display="none";

        }

    });

}

// ---------- Dark Mode ----------

let dark=false;

const themeBtn=document.querySelector(".header-actions button");

themeBtn.addEventListener("click",()=>{

    dark=!dark;

    document.body.classList.toggle("dark");

    toast(dark ? "Dark Mode" : "Light Mode");

});

// ---------- Clear Chats ----------

function clearChats(){

    if(confirm("Delete all chats?")){

        chats=[];

        saveChats();

        createChat();

        toast("All Chats Deleted");

    }

}

// ---------- Keyboard Shortcuts ----------

document.addEventListener("keydown",(e)=>{

    // Ctrl + N

    if(e.ctrlKey && e.key==="n"){

        e.preventDefault();

        createChat();

    }

    // Ctrl + /

    if(e.ctrlKey && e.key==="/"){

        e.preventDefault();

        userInput.focus();

    }

});

// ---------- Auto Focus ----------

window.onload=()=>{

    userInput.focus();

}

// ---------- Startup ----------

if(chats.length){

    addWelcomeMessage();

    renderMessages();

}


