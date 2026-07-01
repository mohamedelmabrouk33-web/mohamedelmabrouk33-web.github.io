
// ================== DATA ==================
const cars = {
    "IBIZA": 150,
    "KIA RIO": 150,
    "Golf 8 GTE": 250,
    'Mercedes C180':500,
     "CLIO 5": 150,
     "KIA PICANTO":130,
     "HYNDAI i20":150,
     "POLO 8":150,
     "SKODA":150,
     "RANGE ROVER":500,

};

// ================== LOADER ==================
window.onload = () => {
    const loader = document.getElementById("loader");
    if(loader) loader.style.display = "none";
};

// ================== SCROLL TO CARS ==================
function scrollToCars(){
    const section = document.getElementById("cars");
    if(section){
        section.scrollIntoView({behavior:"smooth"});
    }
}

// ================== BOOK CAR (Home) ==================
function bookCar(name){
    localStorage.setItem("selectedCar", name);
    window.location.href = "booking.html";
}

// ================== PRICE CALCULATOR ==================
function updatePrice(){

    const car = document.getElementById("car");
    const days = document.getElementById("days");
    const total = document.getElementById("total");

    if(!car || !days || !total) return;

    let price = cars[car.value];
    let d = parseInt(days.value || 1);

    total.innerText = price * d;
}

// ================== INIT BOOKING PAGE ==================
document.addEventListener("DOMContentLoaded", () => {

    // restore selected car
    const carSelect = document.getElementById("car");
    if(carSelect){
        let saved = localStorage.getItem("selectedCar");
        if(saved){
            carSelect.value = saved;
        }
        updatePrice();
    }

    // events
    if(carSelect){
        carSelect.addEventListener("change", updatePrice);
    }

    const daysInput = document.getElementById("days");
    if(daysInput){
        daysInput.addEventListener("input", updatePrice);
    }

});

// ================== BOOK NOW ACTION ==================
function bookNow(){

    const car = document.getElementById("car").value;
    const days = document.getElementById("days").value;
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const total = document.getElementById("total").innerText;

    if(!name || !phone){
        alert("❌ Please fill all fields");
        return;
    }

    // WhatsApp message (PRO FEATURE 🔥)
    const msg = `🚗 Booking Request:
Car: ${car}
Days: ${days}
Name: ${name}
Phone: ${phone}
Total: ${total} DT`;

    const url = "https://wa.me/216XXXXXXXX?text=" + encodeURIComponent(msg);

    window.open(url, "_blank");
}

// ================== SEARCH FILTER (HOME PAGE) ==================
const search = document.getElementById("search");

if(search){
    search.addEventListener("keyup", function(){

        let value = this.value.toLowerCase();
        let cards = document.querySelectorAll(".car-card");

        cards.forEach(card => {

            let name = card.querySelector("h3").innerText.toLowerCase();

            if(name.includes(value)){
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });
}