let buttons = document.querySelectorAll(".discountButton");
let discounts = ["10%", "15%", "25%", "50%", "75%"];
let flipped = false;
let currentDiscount = null;

function disableButtons(){
    if(flipped){
        buttons.forEach((button) => {
            button.disabled = true;
            button.ariaDisabled = "true"
        });
    }
}

buttons.forEach((button) => {
    button.addEventListener('click', function() {
        console.log("Flipped")
        if(!flipped){
            let newDiscount = discounts[Math.floor(Math.random() * discounts.length)]
            
            const backFace = button.querySelector(".discountCard-back");
            backFace.innerText = newDiscount;

            flipped = true
            button.classList.add('is-flipped')
            disableButtons()
        }
    });
});

