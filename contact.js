const chatWindow = document.getElementById("chatWindow");
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

let conversationHistory = [
    { role: "bot", text: "Hola, soy tu asistente virtual de PsicoRed. ¿En qué puedo ayudarte?" }
];

function addMessage(text, sender = "bot") {
    const msg = document.createElement("div");
    msg.className = `${sender}-msg bubble`;
    msg.textContent = text;
    chatWindow.appendChild(msg);

    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function botResponse(userMsg) {

    userMsg = userMsg.toLowerCase();

    if (userMsg.includes("ansiedad")) {
        return "Puedo ayudarte con técnicas de respiración, mindfulness y recomendaciones profesionales para aliviar la ansiedad.";
    }

    if (userMsg.includes("estres") || userMsg.includes("estrés")) {
        return "El estrés es común. Te puedo sugerir ejercicios de relajación o recursos disponibles en nuestra sección de bienestar.";
    }

    if (userMsg.includes("cita")) {
        return "Para agendar una cita, visita la sección *Citas* del menú. Ahí puedes ver horarios y psicólogos disponibles.";
    }

    if (userMsg.includes("recursos")) {
        return "Puedes encontrar guías, artículos y material de apoyo en la sección *Recursos* del sitio.";
    }

    return "Entiendo. ¿Podrías contarme un poco más? Estoy aquí para apoyarte.";
}

sendBtn.addEventListener("click", () => {
    const text = input.value.trim();
    if (text === "") return;

    addMessage(text, "user");
    conversationHistory.push({ role: "user", text });

    const response = botResponse(text);
    setTimeout(() => {
        addMessage(response, "bot");
        conversationHistory.push({ role: "bot", text: response });
    }, 500);

    input.value = "";
});
