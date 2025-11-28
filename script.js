const firstDiv = document.querySelector(".first-container");
const secondDiv = document.querySelector(".second-container");
const searchBtn = document.querySelector("#searchBtn");


const date = document.querySelector("#selectDate");

const years = document.querySelector(".years");
const months = document.querySelector(".months");
const days = document.querySelector(".days");
const hours = document.querySelector(".hours");  // ✅ dot added
const minutes = document.querySelector(".minutes");
const seconds = document.querySelector(".seconds");
const output = document.querySelector(".output"); // countdown span
let searchAgainBtn;
let clearint;

searchBtn.addEventListener("click", () => {
    const dobValue = date.value;

    if (!dobValue) {
        alert("Please select your date of birth");
        return;
    }

    firstDiv.style.display = "none";
    secondDiv.style.display = "block";

    const dob = new Date(dobValue);
    secondDiv.innerHTML="<h1>Loading.......</h1>"
    clearint= setInterval(() => {
        calculateLifetime(dob);
    }, 1000);
});

function calculateLifetime(dob) {
    const now = new Date();

    let y = now.getFullYear() - dob.getFullYear();
    let m = now.getMonth() - dob.getMonth();
    let d = now.getDate() - dob.getDate();
    let h = now.getHours() - dob.getHours();
    let min = now.getMinutes() - dob.getMinutes();
    let s = now.getSeconds() - dob.getSeconds();

    // 🔥 Month, Day, Hour, Minute, Second Adjustments
    if (s < 0) {
        s += 60;
        min--;
    }
    if (min < 0) {
        min += 60;
        h--;
    }
    if (h < 0) {
        h += 24;
        d--;
    }
    if (d < 0) {
        // previous month ke days add karo
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
        d += prevMonth;
        m--;
    }
    if (m < 0) {
        m += 12;
        y--;
    }

    // Countdown Style Output
    secondDiv.innerHTML=`
    <h1 class="greet">How Much Life Journey Covered, Till Now</h1>
            <div class="count">
                <div class="counter">
                    <h1 class="years times">${y}</h1>
                    <h1 class="text">Years</h1>
                </div>

                <div class="counter">
                    <h1 class="months times">${m}</h1>
                    <h1 class="text">Months</h1>
                </div>

                <div class="counter">
                    <h1 class="days times">${d}</h1>
                    <h1 class="text">Day</h1>
                </div>

                <div class="counter">
                    <h1 class="hours times">${h}</h1>
                    <h1 class="text">Hours</h1>
                </div>

                <div class="counter">
                    <h1 class="minutes times">${min}</h1>
                    <h1 class="text">Minutes</h1>
                </div>

                <div class="counter">
                    <h1 class="seconds times">${s}</h1>
                    <h1 class="text">Seconds</h1>
                </div>
                
            </div>

            <div class="button-div">
                <button type="submit" class="search search-again">
                 Search-again
               </button>
            </div>
    `
    searchAgainBtn= document.querySelector(".search-again");
    searchAgainBtn.addEventListener("click", () => {
      clearInterval(clearint);
      date.value=""; 
       secondDiv.innerHTML="";

    secondDiv.style.display = "none";
    firstDiv.style.display = "block";
});
}
 
