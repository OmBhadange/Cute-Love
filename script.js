const boy = document.getElementById("boy");
const message = document.getElementById("message");
const heart = document.getElementById("heart");
const btn = document.getElementById("forgiveBtn");

setTimeout(() => {
    boy.style.left = "0px";
}, 1000);

setTimeout(() => {
    heart.innerHTML= "♥️"
}, 3000);

setTimeout(() => {
    message.style.opacity= "1";
    message.style.transform = "translateY(0px)"
}, 2500)


btn.addEventListener("click",()=>{

    btn.innerHTML="Yay!! ❤️🥹";

    for(let i=0;i<100;i++){

        let h=document.createElement("div");

        h.className="floatHeart";

        h.innerHTML=Math.random()>0.5?"❤️":"💖";

        h.style.left=Math.random()*window.innerWidth+"px";

        h.style.top=window.innerHeight+"px";

        h.style.fontSize=(20+Math.random()*30)+"px";

        document.body.appendChild(h);

        setTimeout(()=>{
            h.remove();
        },4000);

    }
    message.innerHTML = `
    
    <h1> I LOVE YOU BACCHA 🩷 <h1/>

    <p> Baal Thanks Tu Mala maaf kela Baal parat asa nhi honar <br><br>

    Baal tula hai kasa vatta maza chotu sa web sit , <br>
    Baal parat asa nhi honar please tu ata shanta ho na, <br>
    I love u Baccha And Sorry baby me tula naraj kela parat nhi honar asa baal 
    🥺🩷
    <p/>

    `;

});

