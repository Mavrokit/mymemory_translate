document.addEventListener('DOMContentLoaded', () => {
    
const translateBtn = document.getElementById('translateBtn');
const input = document.getElementById('input');
const output = document.getElementById('output');

async function translateText() {
    const text = input.value.trim();
    if (text == "") { 
        output.innerHTML = "Будь ласка ведіть текст";
        return;
}
const safeText = encodeURIComponent(text);
const email = "logika@gmail.com";
const url = `https://api.mymemory.translated.net/get?q=${safeText}&langpair=uk|en&de=${email}`;
const response = await fetch(url);
const data = await response.json();

console.log(data);
output.innerHTML = data.responseData.translatedText;

}
translateBtn.addEventListener('click', translateText);

});