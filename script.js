
// Get the display element
const display = document.getElementById("display");

// Get all calculator buttons
const buttons = document.querySelectorAll(".buttons button");

// Add click event to buttons
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const value = button.textContent;

        if (value === "C") {
            display.value = "0";
        }

        else if (value === "DEL") {
            display.value = display.value.slice(0, -1);

            if (display.value === "") {
                display.value = "0";
            }
        }

        else if (value === "=") {
            try {
                display.value = Function(
                    '"use strict"; return (' + display.value + ')'
                )();
            } catch {
                display.value = "Error";
            }
        }

        else if (value === "%") {
            display.value = Number(display.value) / 100;
        }

        else {
            if (display.value === "0" || display.value === "Error") {
                display.value = value;
            } else {
                display.value += value;
            }
        }

    });

});