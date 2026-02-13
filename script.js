window.addEventListener("DOMContentLoaded", function() {

    // Slideshow
    let slideIndex = 0;
    let slides = document.querySelectorAll(".slide");

    function showSlides() {
        slides.forEach(slide => slide.style.display = "none");
        slideIndex++;
        if (slideIndex > slides.length) slideIndex = 1;
        slides[slideIndex-1].style.display = "block";
        setTimeout(showSlides, 2500);
    }

    showSlides();

    // Surprise with Sparkles
    function showSurprise() {
        const surprise = document.getElementById("surprise");
        surprise.style.display = "block";
        surprise.classList.add("glow");

        // Sparkle burst
        for (let j = 0; j < 50; j++) {
            setTimeout(() => createSparkle(), j * 100);
        }
    }
    window.showSurprise = showSurprise; // make function global

    function createSparkle() {
        let sparkle = document.createElement("div");
        sparkle.className = "sparkle";
        sparkle.innerHTML = Math.random() < 0.5 ? "✨" : "💖";
        sparkle.style.left = Math.random() * 100 + "vw";
        sparkle.style.top = Math.random() * 50 + "vh";
        sparkle.style.fontSize = (Math.random() * 30 + 10) + "px";
        document.body.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 2000);
    }

    // Floating Hearts & Roses
    setInterval(() => {
        let element = document.createElement("div");
        element.className = "floating";
        element.innerHTML = Math.random() < 0.5 ? "❤️" : "🌹";
        element.style.left = Math.random() * 100 + "vw";
        element.style.fontSize = (Math.random() * 30 + 15) + "px";
        document.body.appendChild(element);
        setTimeout(() => element.remove(), 6000);
    }, 500);

    // Background Music
    let music = document.getElementById("bgMusic");
    window.toggleMusic = function() {
        if (music.paused) music.play();
        else music.pause();
    }

    // 💌 Multiple Love Letters
    let loveTexts = [
        "Kituuuu, every moment with you feels magical. You are my sunshine on cloudy days and my calm in the storm. ❤️",
        "I love the way your smile brightens my world, and your laughter fills my heart. Happy Valentine's Day, my love! 💕",
        "Forever isn’t enough to show how much I love you. You are my everything, Kituuuu. Always and always. 🌹"
    ];

    let i = 0;
    let textIndex = 0;
    let loveTextEl = document.getElementById("loveText");

    function typeLove() {
        if(i < loveTexts[textIndex].length) {
            loveTextEl.innerHTML += loveTexts[textIndex].charAt(i);
            i++;
            setTimeout(typeLove, 60);
        } else {
            setTimeout(nextLove, 3000);
        }
    }

    function nextLove() {
        i = 0;
        textIndex = (textIndex + 1) % loveTexts.length;
        loveTextEl.innerHTML = "";
        typeLove();
    }

    typeLove();
});
function bottomSurprise() {
    // Mini fireworks at bottom
    for (let i = 0; i < 30; i++) {
        setTimeout(() => createBottomFirework(), i * 100);
    }
}

function createBottomFirework() {
    let firework = document.createElement("div");
    firework.className = "sparkle";
    firework.innerHTML = Math.random() < 0.5 ? "❤️" : "✨";
    firework.style.left = Math.random() * 100 + "vw";
    firework.style.top = "90vh"; // bottom area
    firework.style.fontSize = (Math.random() * 25 + 10) + "px";
    document.body.appendChild(firework);

    setTimeout(() => firework.remove(), 2500);
}
window.bottomSurprise = bottomSurprise;

// Make sure these are global functions
function showExtra() {
    const extra = document.getElementById("extraSurprise");
    extra.style.display = "block";
    extra.scrollIntoView({behavior: "smooth"});

    const bigLetter = `My Dearest Kituuuu ❤️,

From the moment you came into my life, everything changed. 
You are the light that brightens my darkest days, the warmth that fills my heart, 
and the reason I wake up every morning with a smile. 

I love your laughter, your kindness, your gentle soul, 
and every little thing that makes you, you. 
Being with you feels like a beautiful dream that I never want to end. 

No words can ever truly express how much you mean to me, 
but I hope this letter gives you a glimpse of my endless love. 

Happy Valentine's Day, my love. You are my forever, my everything , my kittuuuuu paapuuuuu
meeeee lovessssss youuuuu soooo muchhhhhhhhh. 💕🌹`;

    const bigLetterEl = document.getElementById("bigLoveLetter");
    bigLetterEl.innerHTML = ""; // reset if clicked again
    let i = 0;

    function typeBigLetter() {
        if(i < bigLetter.length) {
            bigLetterEl.innerHTML += bigLetter.charAt(i);
            i++;
            setTimeout(typeBigLetter, 40);
        }
    }

    typeBigLetter();
}

function closeExtra() {
    const extra = document.getElementById("extraSurprise");
    extra.style.display = "none";
    window.scrollTo({ top: 0, behavior: 'smooth' });
}