

function createButton() {
    if (document.getElementById('analysisButton')) return;
    const analysisButton = document.createElement("button");
    analysisButton.textContent = "Analyze Code";
    analysisButton.style.position = "fixed";
    analysisButton.style.zIndex = "9999";
    analysisButton.style.padding = "10px 20px";
    analysisButton.style.backgroundColor = "#4CAF50";
    analysisButton.style.color = "white";
    analysisButton.style.border = "none";
    analysisButton.style.borderRadius = "5px";
    analysisButton.style.cursor = "pointer";

    analysisButton.id = "analysisButton";

    const nav = document.querySelector('nav');

    if (nav) {
        nav.appendChild(analysisButton);
    }
    analysisButton.addEventListener('click', () => {
        console.log("clicked");
    })
}
console.log("content sript loaded.")
chrome.storage.local.get(['analysisEnabled'],(result)=>{
    if(result.analysisEnabled){
        createButton();
    }
})

chrome.runtime.onMessage.addListener((message) => {
    if (message.action==="showButton"){
        createButton();
    }

    if(message.action==="hideButton"){
        document.getElementById("analysisButton")?.remove();
    }
})



