const formEl = document.querySelector('form');
const outputEl = document.querySelector('#output');
const inputEl = document.querySelector('#input');
const switchEl = document.querySelector(".switch");
const title = document.querySelector(".title");
const copy = document.querySelector('.copy');


formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const inputValue = inputEl.value;
    const inputType = inputEl.getAttribute('data-type');

   convert(inputType, inputValue)
});

switchEl.addEventListener('click', (e) => {
    const type = inputEl.getAttribute('data-type');
    inputEl.value = '';
    outputEl.innerText = '';

    if(type == 'binary'){
        e.target.setAttribute('data-type', 'text');
        inputEl.setAttribute('data-type', 'text');
        inputEl.setAttribute('placeholder', 'Input Plain Text...');
        outputEl.innerText = 'Binary Output';
        title.innerText = 'Text To Binary';
    } else if(type === 'text'){
         e.target.setAttribute('data-type', 'binary');
        inputEl.setAttribute('data-type', 'binary');
        inputEl.setAttribute('placeholder', 'Input Binary Code....');
        outputEl.innerText = 'Text Output';
        title.innerText = 'Binary To Text';
    }
});




function convert(type, inputValue){
    let output = '';
    if(type == 'binary'){
      output = binaryToText(inputValue);
    }else if( type === 'text'){
        output = textToBinary(inputValue);
    }
    outputEl.innerText = output;
}


function binaryToText(input){
    return input
    .split(' ')
    .map(number => parseInt(number, 2))
    .map(number => String.fromCharCode(number))
    .join('');

}

function textToBinary(input){
    return input
    .split('')
    .map( latter => latter.charCodeAt(0))
    .map(latter => latter.toString(2))
    .join(' ');
}


copy.addEventListener('click', (e) => {
    // icon change
    e.target.innerHTML ='<ion-icon name="clipboard"></ion-icon>';

    // copy output
    copyOutput();

    // reset icon
    setTimeout(() =>  {
        e.target.innerHTML = '<ion-icon name="clipboard-outline"></ion-icon>';
    }, 1000);
});

function copyOutput(){
    const text = outputEl.innerText;

    // modern & simple way
    navigator.clipboard.writeText(text)
      .then(() => {
          console.log("Copied:", text);
      })
      .catch(err => {
          console.error("Failed to copy:", err);
      });
}