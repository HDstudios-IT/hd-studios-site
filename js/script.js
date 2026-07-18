window.onload = function () {

    let mybutton = document.getElementById("topBtn");

    window.onscroll = function () {

        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {

            mybutton.style.display = "block";

        } else {

            mybutton.style.display = "none";

        }

    };

};

function topFunction() {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

}
// =====================
// Hareketli Sayaç
// =====================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const count = +counter.innerText;

        const increment = Math.ceil(target / 100);

        if (count < target) {

            counter.innerText = count + increment;

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target;

            if(target == 50){

                counter.innerText += "+";

            }

            if(target == 20){

                counter.innerText += "+";

            }

            if(target == 100){

                counter.innerText += "%";

            }

        }

    };

    updateCounter();

});
// =====================
// Daktilo Efekti
// =====================

const texts = [
    "💻 Web Siteleri Geliştiriyoruz",
    "📱 Mobil Uygulamalar Geliştiriyoruz",
    "🎮 Unity Oyunları Geliştiriyoruz",
    "⚙️ Masaüstü Yazılımlar Geliştiriyoruz"
];

const typing = document.getElementById("typing");

let textIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const current = texts[textIndex];

    if (!deleting) {
        typing.textContent = current.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === current.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typing.textContent = current.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            textIndex = (textIndex + 1) % texts.length;
        }
    }

    setTimeout(typeEffect, deleting ? 40 : 70);
}

typeEffect();