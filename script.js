/*==================================================
        HAPPY BIRTHDAY WEBSITE
==================================================*/


/*==================================================
        PART 1 - VARIABLES
==================================================*/

// Gift

const openGift = document.getElementById("openGift");
const giftBox = document.querySelector(".gift-box");

// Cake

const cakeSection = document.getElementById("cakeSection");

// Microphone

const micSection = document.getElementById("micSection");
const enableMic = document.getElementById("enableMic");
const volumeLevel = document.getElementById("volumeLevel");

// Candles

const flame2 = document.getElementById("flame2");
const flame0 = document.getElementById("flame0");

// Birthday Message

const birthdayMessage = document.getElementById("birthdayMessage");

// Audio

const birthdaySong = document.getElementById("birthdaySong");

// Effects

const smokeContainer = document.getElementById("smokeContainer");
const confettiContainer = document.getElementById("confettiContainer");
const fireworks = document.getElementById("fireworks");
const heartsContainer = document.getElementById("heartsContainer");

// Status

const status = document.getElementById("status");


// Variables

let giftOpened = false;
let candleBlown = false;


/*==================================================
        PART 2 - OPEN GIFT
==================================================*/

openGift.addEventListener("click", function(){


birthdaySong.play().catch(function(error){

    console.log(error);

});

});


/*==================================================
        PART 3 - MICROPHONE
==================================================*/

async function startMicrophone(){




}


/*==================================================
        PART 4 - EXTINGUISH CANDLES
==================================================*/

function extinguishCandles(){




}


/*==================================================
        PART 5 - CELEBRATION
==================================================*/

function startCelebration(){




}


/*==================================================
        PART 6 - SMOKE
==================================================*/

function createSmoke(){




}


/*==================================================
        PART 7 - CONFETTI
==================================================*/

function launchConfetti(){




}


/*==================================================
        PART 8 - FIREWORKS
==================================================*/

function launchFireworks(){




}


/*==================================================
        PART 9 - FLOATING HEARTS
==================================================*/

function createHearts(){




}


/*==================================================
        PART 10 - RESTART
==================================================*/

function restartBirthday(){

    location.reload();

}

/*==================================================
        PART 2 - OPEN THE GIFT
==================================================*/

/*======================
      OPEN GIFT
=======================*/

openGift.addEventListener("click", function(){

    // Prevent opening twice

    if(giftOpened){

        return;

    }

    giftOpened = true;

    /* Disable Button */

    openGift.disabled = true;

    openGift.innerHTML = "🎁 Opening...";

    /* Update Status */

    status.innerHTML = "✨ Your gift is opening...";

    /* Open Gift Animation */

    giftBox.classList.add("open");

    /* Wait for Gift Animation */

    setTimeout(function(){

        /* Show Cake */

        cakeSection.classList.remove("hidden");

        cakeSection.classList.add("show");

        /* Show Microphone */

        micSection.classList.remove("hidden");

        micSection.classList.add("show");

        /* Hide Open Gift Button */

        openGift.style.display = "none";

        /* New Status */

        status.innerHTML =
        "🎤 Enable your microphone and blow the candles!";

    },1500);

});

/*==================================================
        PART 3 - MICROPHONE
==================================================*/

/*======================
    ENABLE MICROPHONE
=======================*/

enableMic.addEventListener("click", startMicrophone);


/*======================
    START MICROPHONE
=======================*/

async function startMicrophone(){

    try{

        /* Update Status */

        status.innerHTML =
        "🎤 Microphone Enabled! Blow the candles.";

        /* Disable Button */

        enableMic.disabled = true;

        enableMic.innerHTML =
        "🎤 Listening...";

        /* Ask for Permission */

        const stream =
        await navigator.mediaDevices.getUserMedia({

            audio:true

        });

        /* Audio Context */

        const audioContext =
        new AudioContext();

        const analyser =
        audioContext.createAnalyser();

        analyser.fftSize = 256;

        /* Connect Microphone */

        const microphone =
        audioContext.createMediaStreamSource(stream);

        microphone.connect(analyser);

        const dataArray =
        new Uint8Array(analyser.frequencyBinCount);

        /*======================
            DETECT BLOW
        =======================*/

        function detectBlow(){

            /* Stop if already blown */

            if(candleBlown){

                return;

            }

            analyser.getByteFrequencyData(dataArray);

            let volume = 0;

            for(let i=0;i<dataArray.length;i++){

                volume += dataArray[i];

            }

            volume =
            volume / dataArray.length;

            /*======================
                UPDATE VOLUME BAR
            =======================*/

            let percent =
            Math.min(volume * 2,100);

            volumeLevel.style.width =
            percent + "%";

            /*======================
                BLOW THRESHOLD
            =======================*/

            if(volume > 55){

                candleBlown = true;

                status.innerHTML =
                "💨 Great Blow!";

                extinguishCandles();

                return;

            }

            requestAnimationFrame(detectBlow);

        }

        detectBlow();

    }

    catch(error){

        status.innerHTML =
        "❌ Microphone permission denied.";

        enableMic.disabled = false;

        enableMic.innerHTML =
        "🎤 Enable Microphone";

    }

}
/*==================================================
        PART 4 - EXTINGUISH CANDLES
==================================================*/

/*======================
     EXTINGUISH CANDLES
=======================*/

function extinguishCandles(){

    /* Prevent Running Twice */

    if(!candleBlown){

        return;

    }

    /* Turn Off Candle Flames */

    flame2.style.display = "none";

    flame0.style.display = "none";

    /* Show Status */

    status.innerHTML =
    "🎉 Happy Birthday! Making your wish...";

    /* Create Smoke */

    createSmoke();

    /* Small Delay Before Celebration */

    setTimeout(function(){

        startCelebration();

    },1200);

}

/*==================================================
        PART 5 - CELEBRATION
==================================================*/

/*======================
      CELEBRATION
=======================*/

function startCelebration(){

    /*======================
        UPDATE STATUS
    =======================*/

    status.innerHTML =
    "🎉 Happy Birthday! Enjoy your special day!";



    /*======================
         PLAY MUSIC
    =======================*/

    birthdaySong.currentTime = 0;

    birthdaySong.volume = 0.6;

    birthdaySong.play();



    /*======================
        CAKE GLOW
    =======================*/

    const cake =
    document.querySelector(".cake");

    cake.classList.add("celebrate");



    /*======================
        CONFETTI
    =======================*/

    launchConfetti();



    /*======================
        FIREWORKS
    =======================*/

    launchFireworks();



    /*======================
        FLOATING HEARTS
    =======================*/

    createHearts();



    /*======================
      SHOW MESSAGE
    =======================*/

    setTimeout(function(){

        birthdayMessage.classList.remove("hidden");

        birthdayMessage.classList.add("show");

    },1500);



    /*======================
      CONTINUOUS CONFETTI
    =======================*/

    let confettiInterval = setInterval(function(){

        launchConfetti();

    },3500);



    /*======================
      STOP CONFETTI
    =======================*/

    setTimeout(function(){

        clearInterval(confettiInterval);

    },15000);



    /*======================
      EXTRA FIREWORKS
    =======================*/

    setTimeout(function(){

        launchFireworks();

    },2000);



    setTimeout(function(){

        launchFireworks();

    },4500);



    setTimeout(function(){

        launchFireworks();

    },7000);

}
/*==================================================
        PART 6 - SMOKE EFFECT
==================================================*/

/*======================
        CREATE SMOKE
=======================*/

function createSmoke(){

    /* Clear Old Smoke */

    smokeContainer.innerHTML = "";



    /* Candle Positions */

    const positions = [

        -22,

        22

    ];



    /* Create Smoke */

    positions.forEach(function(position){

        for(let i = 0; i < 12; i++){

            const smoke =
            document.createElement("div");

            smoke.className = "smoke";



            /* Random Position */

            smoke.style.left =
            position + (Math.random() * 20 - 10) + "px";



            smoke.style.top =
            (Math.random() * 10) + "px";



            /* Random Size */

            const size =
            12 + Math.random() * 18;

            smoke.style.width =
            size + "px";

            smoke.style.height =
            size + "px";



            /* Random Delay */

            smoke.style.animationDelay =
            (i * 0.15) + "s";



            /* Random Duration */

            smoke.style.animationDuration =
            (2.5 + Math.random()) + "s";



            smokeContainer.appendChild(smoke);



            /* Remove Smoke */

            setTimeout(function(){

                smoke.remove();

            },4000);

        }

    });

}

/*==================================================
        PART 7 - PREMIUM CONFETTI
==================================================*/

/*======================
      LAUNCH CONFETTI
=======================*/

function launchConfetti(){

    /* Luxury Color Palette */

    const colors = [

        "#42A5F5",   // Blue
        "#64B5F6",   // Light Blue
        "#90CAF9",   // Sky Blue
        "#FFFFFF",   // White
        "#FFD700",   // Gold
        "#FFC107",   // Amber
        "#FF80AB",   // Pink
        "#B39DDB"    // Lavender

    ];



    /* Number of Confetti */

    const totalPieces = 250;



    for(let i = 0; i < totalPieces; i++){

        const confetti =
        document.createElement("div");

        confetti.className = "confetti";



        /* Random Position */

        confetti.style.left =
        Math.random() * 100 + "vw";



        confetti.style.top =
        "-30px";



        /* Random Size */

        const width =
        6 + Math.random() * 10;

        const height =
        8 + Math.random() * 18;

        confetti.style.width =
        width + "px";

        confetti.style.height =
        height + "px";



        /* Random Color */

        confetti.style.background =
        colors[Math.floor(Math.random() * colors.length)];



        /* Random Rotation */

        confetti.style.transform =
        "rotate(" + Math.random() * 360 + "deg)";



        /* Random Shape */

        const shape = Math.floor(Math.random() * 3);

        if(shape === 0){

            confetti.style.borderRadius = "50%";

        }

        else if(shape === 1){

            confetti.style.borderRadius = "4px";

        }

        else{

            confetti.style.clipPath =
            "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)";

        }



        /* Random Animation */

        confetti.style.animationDuration =
        (3 + Math.random() * 3) + "s";



        confetti.style.animationDelay =
        (Math.random() * 1.5) + "s";



        /* Random Opacity */

        confetti.style.opacity =
        0.7 + Math.random() * 0.3;



        /* Add to Container */

        confettiContainer.appendChild(confetti);



        /* Remove Automatically */

        setTimeout(function(){

            confetti.remove();

        },7000);

    }

}
/*==================================================
        PART 8 - PREMIUM FIREWORKS
==================================================*/

/*======================
      LAUNCH FIREWORKS
=======================*/

function launchFireworks(){

    /* Firework Colors */

    const colors = [

        "#42A5F5",
        "#64B5F6",
        "#90CAF9",
        "#FFFFFF",
        "#FFD700",
        "#FFC107",
        "#FF80AB",
        "#BA68C8"

    ];



    /* Number of Fireworks */

    const totalFireworks = 12;



    for(let i = 0; i < totalFireworks; i++){

        setTimeout(function(){

            /* Explosion Position */

            const centerX =
            Math.random() * window.innerWidth;

            const centerY =
            Math.random() * (window.innerHeight * 0.5);



            /* Explosion Particles */

            const particles = 35;



            for(let j = 0; j < particles; j++){

                const particle =
                document.createElement("div");

                particle.className = "firework";



                particle.style.left =
                centerX + "px";

                particle.style.top =
                centerY + "px";



                /* Random Color */

                const color =
                colors[Math.floor(Math.random() * colors.length)];

                particle.style.background = color;



                /* Random Size */

                const size =
                5 + Math.random() * 8;

                particle.style.width =
                size + "px";

                particle.style.height =
                size + "px";



                /* Explosion Direction */

                const angle =
                Math.random() * Math.PI * 2;

                const distance =
                80 + Math.random() * 140;



                particle.animate(

                    [

                        {

                            transform:

                            "translate(0px,0px) scale(1)",

                            opacity:1

                        },

                        {

                            transform:

                            `translate(${Math.cos(angle)*distance}px,

                            ${Math.sin(angle)*distance}px)

                            scale(0)`,

                            opacity:0

                        }

                    ],

                    {

                        duration:

                        1000 + Math.random()*600,

                        easing:"ease-out",

                        fill:"forwards"

                    }

                );



                fireworks.appendChild(particle);



                /* Remove */

                setTimeout(function(){

                    particle.remove();

                },1800);

            }

        },i*400);

    }

}
/*==================================================
        PART 9 - PREMIUM FLOATING HEARTS
==================================================*/

/*======================
     CREATE HEARTS
=======================*/

function createHearts(){

    /* Heart Colors */

    const colors = [

        "#42A5F5",
        "#64B5F6",
        "#90CAF9",
        "#FFFFFF",
        "#FF80AB",
        "#FFD700"

    ];



    /* Number of Hearts */

    const totalHearts = 50;



    for(let i = 0; i < totalHearts; i++){

        setTimeout(function(){

            const heart =
            document.createElement("div");

            heart.className = "heart";



            /* Heart Emoji */

            heart.innerHTML = "💙";



            /* Random Position */

            heart.style.left =
            Math.random() * 100 + "vw";

            heart.style.bottom =
            "-50px";



            /* Random Size */

            const size =
            20 + Math.random() * 35;

            heart.style.fontSize =
            size + "px";



            /* Random Color */

            heart.style.color =
            colors[Math.floor(Math.random() * colors.length)];



            /* Random Opacity */

            heart.style.opacity =
            0.7 + Math.random() * 0.3;



            /* Floating Animation */

            const duration =
            4 + Math.random() * 4;

            const drift =
            (Math.random() * 200) - 100;



            heart.animate(

                [

                    {

                        transform:
                        "translate(0,0) scale(0.5)",

                        opacity:0

                    },

                    {

                        opacity:1,

                        offset:0.2

                    },

                    {

                        transform:
                        `translate(${drift}px,-110vh) scale(1.4)`,

                        opacity:0

                    }

                ],

                {

                    duration:duration * 1000,

                    easing:"ease-out",

                    fill:"forwards"

                }

            );



            /* Add to Container */

            heartsContainer.appendChild(heart);



            /* Remove */

            setTimeout(function(){

                heart.remove();

            },duration * 1000);

        },i * 120);

    }

}
/*==================================================
        PART 10 - RESTART BIRTHDAY
==================================================*/

/*======================
      RESTART BUTTON
=======================*/

function restartBirthday(){

    /*======================
        STOP MUSIC
    =======================*/

    birthdaySong.pause();

    birthdaySong.currentTime = 0;



    /*======================
        RESET VARIABLES
    =======================*/

    giftOpened = false;

    candleBlown = false;



    /*======================
        CLEAR EFFECTS
    =======================*/

    smokeContainer.innerHTML = "";

    confettiContainer.innerHTML = "";

    fireworks.innerHTML = "";

    heartsContainer.innerHTML = "";



    /*======================
        RELOAD PAGE
    =======================*/

    location.reload();

}
const cake = document.querySelector(".cake");
const knife = document.getElementById("knife");
const typedMessage = document.getElementById("typedMessage");

let sliced = false;
let typedStarted = false;
let index = 0;

/* ================= CAKE CLICK ================= */

cake?.addEventListener("click", sliceCake);

function sliceCake(){
        const knife = document.getElementById("knife");

    if (sliced) return;
    sliced = true;

    if (!knife) return;

    // show knife
    knife.classList.add("show");
    knife.style.animation = "sliceDown 1s ease forwards";

    // when knife finishes
    knife.addEventListener("animationend", () => {

        document.querySelector(".cake-left")?.classList.add("moveLeft");
        document.querySelector(".cake-right")?.classList.add("moveRight");

        setTimeout(() => {
            document.getElementById("letterSection")?.classList.add("show");
        }, 500);

    }, { once: true });
}

/* ================= ENVELOPE CLICK ================= */

document.getElementById("openLetter")?.addEventListener("click", function () {
document.getElementById("letterSection")
    if (typedStarted) return;
    typedStarted = true;

    this.classList.add("open");

    setTimeout(() => {
        typeLetter();
    }, 600);
});

/* ================= TYPEWRITER ================= */

const message = `
Dear Kate,

Happy 20th Birthday!

I hope today reminds you of how loved,
valued, and appreciated you are.

May this new chapter bring you closer
to your dreams and fill your life with
joy, peace, and unforgettable memories.

Never forget that God has amazing plans
for your future.

Happy Birthday!

💙
`;
document.getElementById("openLetter")
function typeLetter(){

    if (!typedMessage) return;

    if (index === 0) {
        typedMessage.innerHTML = ""; // clean start
    }

    if (index < message.length) {
        typedMessage.innerHTML += message.charAt(index);
        index++;
        setTimeout(typeLetter, 40);
    }
}
document.getElementById("cake")

const popup = document.getElementById("photoPopup");

const photos = document.querySelectorAll(".photo");

function showMemories(){

    popup.style.display = "flex";

    photos.forEach(photo=>{
        photo.classList.remove("show");
    });

    photos.forEach((photo,index)=>{

        setTimeout(()=>{

            photo.classList.add("show");

        },index*1800);

    });

}

function blowOut(){

    flame.style.display="none";

    setTimeout(showMemories,1000);

}