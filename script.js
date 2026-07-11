const inputText=document.getElementById("inputText");
const outputText=document.getElementById("outputText");

const fromLang=document.getElementById("fromLang");
const toLang=document.getElementById("toLang");

const translateBtn=document.getElementById("translateBtn");

const loading=document.getElementById("loading");

const copyBtn=document.getElementById("copyBtn");

const speakBtn=document.getElementById("speakBtn");

const swap=document.getElementById("swap");

translateBtn.addEventListener("click",translateText);

async function translateText(){

let text=inputText.value.trim();

if(text===""){

alert("Please enter some text.");

return;

}

loading.style.display="block";

outputText.value="";

try{

const url=`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${fromLang.value}|${toLang.value}`;

const response=await fetch(url);

const data=await response.json();

outputText.value=data.responseData.translatedText;

}

catch(error){

outputText.value="Translation failed.";

}

loading.style.display="none";

}

copyBtn.addEventListener("click",()=>{

navigator.clipboard.writeText(outputText.value);

alert("Copied Successfully!");

});

speakBtn.addEventListener("click",()=>{

const speech=new SpeechSynthesisUtterance(outputText.value);

speech.lang=toLang.value;

speechSynthesis.speak(speech);

});

swap.addEventListener("click",()=>{

let temp=fromLang.value;

fromLang.value=toLang.value;

toLang.value=temp;

let txt=inputText.value;

inputText.value=outputText.value;

outputText.value=txt;

});