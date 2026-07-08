// ================================
// GAMEZONE STORE
// ================================

// Banner Slider
const banners = [
    "./images/banner1.jpg",
    "./images/banner2.jpg",
    "./images/banner3.jpg",
    "./images/banner4.jpg",
    "./images/banner5.jpg"
];

let bannerIndex = 0;
const banner = document.getElementById("banner");

function changeBanner() {

    bannerIndex++;

    if (bannerIndex >= banners.length) {
        bannerIndex = 0;
    }

    banner.src = banners[bannerIndex];

}

setInterval(changeBanner, 3000);

// ================================
// CART
// ================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cartCount");

function updateCart() {

    cartCount.textContent = cart.length;

    localStorage.setItem("cart", JSON.stringify(cart));

}

updateCart();

// ================================
// MODAL
// ================================

const modal = document.getElementById("buyModal");

function openModal(game){

    modal.classList.remove("hidden");
    modal.classList.add("flex");

    document.getElementById("gameName").value = game;

}

function closeModal(){

    modal.classList.remove("flex");
    modal.classList.add("hidden");

}

// ================================
// PEMBELIAN
// ================================

document
.getElementById("buyForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const game = document.getElementById("gameName").value;

    const id = document.getElementById("userId").value;

    const nominal = document.getElementById("nominal").value;

    const payment = document.getElementById("payment").value;

    cart.push({

        game,

        id,

        nominal,

        payment,

        date:new Date().toLocaleString("id-ID")

    });

    updateCart();

    alert(
`====================================

PEMBELIAN BERHASIL

Game :
${game}

User ID :
${id}

Nominal :
${nominal}

Pembayaran :
${payment}

Status :
Berhasil

====================================`
    );

    this.reset();

    closeModal();

});

// ================================
// SEARCH
// ================================

const search = document.getElementById("search");

search.addEventListener("keyup", function(){

    const keyword = this.value.toLowerCase();

    const cards = document.querySelectorAll(".card");

    cards.forEach(function(card){

        const title = card
        .querySelector("h3")
        .textContent
        .toLowerCase();

        if(title.includes(keyword)){

            card.style.display="block";

        }else{

            card.style.display="none";

        }

    });

});

// ================================
// SCROLL ANIMATION
// ================================

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("fade-up");

        }

    });

});

document.querySelectorAll(".card").forEach(card=>{

    observer.observe(card);

});

// ================================
// KLIK CART
// ================================

document
.querySelector(".fa-cart-shopping")
.addEventListener("click",()=>{

if(cart.length===0){

alert("Keranjang masih kosong.");

return;

}

let text="===== KERANJANG =====\n\n";

cart.forEach((item,index)=>{

text+=`${index+1}. ${item.game}

ID : ${item.id}

${item.nominal}

${item.payment}

${item.date}

-------------------------

`;

});

alert(text);

});