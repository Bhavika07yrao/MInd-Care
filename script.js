let role = "";

function setRole(selectedRole){
role = selectedRole;

document.getElementById("roleSection").classList.add("hidden");
document.getElementById("chatSection").classList.remove("hidden");

if(role === "patient"){
document.getElementById("roleTitle").innerText = "Patient Support Mode";
addBotMessage("Hello. I am here to support you. You can talk freely.");
}

if(role === "doctor"){
document.getElementById("roleTitle").innerText = "Doctor Support Mode";
addBotMessage("Hello Doctor. I can assist with supportive communication strategies and mental health resources.");
}

if(role === "store"){
document.getElementById("roleTitle").innerText = "Medical Store Support Mode";
addBotMessage("Hello. I can guide you on how to respond sensitively to customers with emotional distress.");
}
}

function sendMessage(){
let input = document.getElementById("userInput").value;
if(!input) return;

addUserMessage(input);
generateResponse(input.toLowerCase());
document.getElementById("userInput").value="";
}

function addUserMessage(message){
let chatBox = document.getElementById("chatBox");
chatBox.innerHTML += `<div class="userMsg"><b>You:</b> ${message}</div>`;
chatBox.scrollTop = chatBox.scrollHeight;
}

function addBotMessage(message){
let chatBox = document.getElementById("chatBox");
chatBox.innerHTML += `<div class="botMsg"><b>MindCare:</b> ${message}</div>`;
chatBox.scrollTop = chatBox.scrollHeight;
}

function generateResponse(message){

// Crisis Detection
if(message.includes("suicide") || message.includes("kill myself") || message.includes("end my life") || message.includes("hopeless")){
addBotMessage("I am really concerned about you. You are not alone. Please contact your local emergency number immediately.");
addBotMessage("In India, you can call Kiran Mental Health Helpline: 1800-599-0019.");
return;
}

if(role === "patient"){
patientResponse(message);
}

if(role === "doctor"){
doctorResponse(message);
}

if(role === "store"){
storeResponse(message);
}
}

function patientResponse(message){

if(message.includes("sad")){
addBotMessage("I am sorry you feel sad. Try taking 5 slow deep breaths. You can also write down what is making you feel this way.");
}
else if(message.includes("anxious")){
addBotMessage("When feeling anxious, try the 5-4-3-2-1 grounding technique. Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste.");
}
else if(message.includes("sleep")){
addBotMessage("For better sleep, avoid screens 1 hour before bed and try calming breathing exercises.");
}
else{
addBotMessage("I understand. Your feelings are valid. You can share more, and I will listen.");
}
}

function doctorResponse(message){

if(message.includes("depression")){
addBotMessage("For patients with depressive symptoms, encourage CBT-based coping strategies and structured routine.");
}
else if(message.includes("anxiety")){
addBotMessage("Breathing techniques and exposure-based gradual desensitization may help.");
}
else{
addBotMessage("Consider empathetic listening and validating patient emotions before suggesting interventions.");
}
}

function storeResponse(message){

if(message.includes("stress")){
addBotMessage("You may suggest basic wellness products like herbal teas or relaxation aids, but advise consulting a doctor for persistent symptoms.");
}
else{
addBotMessage("If a customer shows distress, speak calmly and recommend professional consultation.");
}
}