// @ts-nocheck
const btn = document.querySelector(".btn");
const input = document.querySelector(".input-box");
const QrimgHolder = document.querySelector(".qr-code")

btn.addEventListener("click",()=>{
 if(!input.value){
  return;
 }
GetQrCode(input.value.trim().replace(/\s+/g, ""));
});

async function GetQrCode(text){
 const response = await fetch(`https://api.qrserver.com/v1/create-qr-code/?data=${text}&size=150x150`);
 const result = await response;

 QrimgHolder.src = `${result.url}`;
 QrimgHolder.classList.add("active");
}