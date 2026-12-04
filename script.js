const video = document.getElementById("video");
const emoji = document.getElementById("emoji");
const emotionText = document.getElementById("emotion-text");

async function loadModels() {
    const modelUrl = "https://justadudewhohacks.github.io/face-api.js/models";
    await faceapi.nets.tinyFaceDetector.loadFromUri(modelUrl);
    await faceapi.nets.faceExpressionNet.loadFromUri(modelUrl);
}

async function startCamera() {
    const stream = await navigator.mediaDevices.getUserMedia({
        video: true
    })
    
    video.srcObject = stream;
}

async function detectEmotion() {
    const detection = await faceapi
    .detectSingleFace(
        video,
        new faceapi.TinyFaceDetectorOptions()
    )
    .withFaceExpressions();

    if(detection){
        const expressions = detection.expressions;

        console.log(expressions);

        const mainemotion = getMainEmotion(expressions);

        updateUI(mainemotion);

    }
}

function updateUI(emotion){
    // Emojis por emoción
    const emojis = {
        happy: "😄",
        sad: "😢",
        angry: "😡",
        surprised: "😲",
        fearful: "😨",
        disgusted: "🤢",
        neutral: "😐"
    };

    // Textos bonitos
    const texts = {
        happy: "Felicidad",
        sad: "Tristeza",
        angry: "Enojo",
        surprised: "Sorpresa",
        fearful: "Miedo",
        disgusted: "Desagrado",
        neutral: "Neutral"
    };

    emoji.textContent = emojis[emotion];

    emotionText.textContent = texts[emotion];
}

function getMainEmotion(expressions) {
    // Valor inicial
    let maxValue = 0;
    // Emoción inicial
    let mainemotion = "neutral";
    // Recorre cada emoción
    for (let emotion in expressions) {
        // Si encuentra una emoción mayor
        if (expressions[emotion] > maxValue) {
            // Guarda el valor más alto
            maxValue = expressions[emotion];
            // Guarda emoción principal
            mainemotion = emotion;
        }
    }

    return mainemotion;
}



async function init() {
    await loadModels();
    await startCamera();

    setInterval(detectEmotion, 2000)
}

init();