const button = document.querySelector(".rent-button");

button.addEventListener("click", function() {
    alert("Thank you for choosing our car");
});


const detailsButtons = document.querySelectorAll(".car-card button");

detailsButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const car = button.parentElement;
        const name = car.querySelector(".car-info h3").textContent;
        const price = car.querySelector(".price h3").textContent;

        alert("Car: " + name + "\nPrice: " + price + " per day");
    });

});