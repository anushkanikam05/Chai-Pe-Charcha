// --- DATA CONFIGURATION ---
const topics = {
    funny: [
        "Agar chai bol sakti, toh kya kehti?",
        "Macchcharon ki meeting about Odomos",
        "Dieting vs Samose ka rishta",
        "Gym ki pehli din ki nautanki"
    ],
    daily: [
        "Monday Morning vs Adrak wali Chai",
        "Office calls jo email ho sakte thhe",
        "Ghar ki kheti vs Terrace gardening",
        "Society group ke 'Good Morning' messages"
    ],
    imagine: [
        "Aliens landing at a local Tapri",
        "If smartphones had feelings",
        "Chai as the world currency",
        "Robot jo sirf paranthe banata hai"
    ]
};

const characters = [
    { name: "Knowledgeable Uncle", personality: "calm", suffix: "beta," },
    { name: "Funny Friend", personality: "joker", suffix: "yaar!" },
    { name: "Cheerful Aunty", personality: "energetic", suffix: "shabaash!" },
    { name: "Gen Z Kid", personality: "modern", suffix: "no cap," },
    { name: "Calm Thinker", personality: "philosopher", suffix: "dost," }
];

const dialogueTemplates = [
    "Suno, {topic} ke baare mein socha hai kabhi?",
    "Arre {suffix} {topic} toh asli emotion hai!",
    "Par mujhe lagta hai {topic} thoda zyada hi ho gaya, haina?",
    "Hahaha! {suffix} Is baat pe ek cup kadak chai banti hai! ☕",
    "Agreed! Chai is life, baaki sab toh moh-maya hai."
];

// --- APP STATE ---
let isMasalaMode = false;
let currentCategory = "funny";
let musicStarted = false;

// --- ELEMENTS ---
const chatWindow = document.getElementById('chat-window');
const typingIndicator = document.getElementById('typing-indicator');
const topicDisplay = document.getElementById('topic-display');
const btnGenerate = document.getElementById('btn-generate');
const btnMasala = document.getElementById('btn-masala');
const bgMusic = document.getElementById('bg-music');
const pourSound = document.getElementById('pour-sound');
const musicLabel = document.getElementById('music-label').querySelector('span');

// --- FUNCTIONS ---

// Toggle Category Tabs
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', (e) => {
        document.querySelector('.tab.active').classList.remove('active');
        e.target.classList.add('active');
        currentCategory = e.target.dataset.cat;
    });
});

// Masala Mode Toggle
btnMasala.addEventListener('click', () => {
    isMasalaMode = !isMasalaMode;
    btnMasala.classList.toggle('active');
    btnMasala.innerText = isMasalaMode ? "🌶️ Masala ON" : "🌶️ Masala Mode";
});

// Main Generation Logic
async function startConversation() {
    // Start Ambience Music on user interaction
    if (!musicStarted) {
        bgMusic.volume = 0.2; 
        bgMusic.play().catch(e => console.log("Audio play blocked"));
        musicStarted = true;
        musicLabel.innerText = "ON";
        musicLabel.style.color = "var(--tapri-orange)";
    }

    chatWindow.innerHTML = ''; 
    const topic = topics[currentCategory][Math.floor(Math.random() * topics[currentCategory].length)];
    topicDisplay.innerText = `Topic: ${topic}`;
    
    // Pick 2 random characters
    const activeChars = [...characters].sort(() => 0.5 - Math.random()).slice(0, 2);

    for (let i = 0; i < dialogueTemplates.length; i++) {
        const char = activeChars[i % 2];
        const delay = isMasalaMode ? 700 : 1800; // Faster in Masala Mode
        
        showTyping(true);
        await new Promise(res => setTimeout(res, delay));
        showTyping(false);

        // Dialogue construction
        let text = dialogueTemplates[i]
            .replace('{topic}', topic)
            .replace('{suffix}', char.suffix);
            
        addMessage(char, text);

        // Random "Positive Surprise" Event
        if (i === 2 && Math.random() > 0.5) {
            pourSound.play(); // Play chai sound
            addMessage({name: "Chaiwala", personality: "calm"}, "Garama-garam chai ready hai! ☕✨");
            await new Promise(res => setTimeout(res, 1000));
        }
    }
}

function showTyping(show) {
    if (show) {
        typingIndicator.classList.remove('hidden');
        chatWindow.appendChild(typingIndicator);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    } else {
        typingIndicator.classList.add('hidden');
    }
}

function addMessage(char, text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `msg left`;
    
    let processedText = text;
    if (isMasalaMode) {
        const masalaEmojis = ["🔥", "😎", "💯", "👏", "⚡"];
        processedText += " " + masalaEmojis[Math.floor(Math.random() * masalaEmojis.length)];
    }

    msgDiv.innerHTML = `<span class="char-name">${char.name}</span>${processedText}`;
    chatWindow.appendChild(msgDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;

    // TTS Voice Logic
    if (document.getElementById('voice-toggle').checked) {
        const utterance = new SpeechSynthesisUtterance(processedText);
        utterance.lang = 'hi-IN';
        utterance.rate = 1.1;
        window.speechSynthesis.speak(utterance);
    }
}

// Button Events
btnGenerate.addEventListener('click', startConversation);
document.getElementById('btn-download').addEventListener('click', () => {
    alert("🎬 Reel frame captured! (In a production app, we would use html2canvas to export this chat as an image or video).");
});