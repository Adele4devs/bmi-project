//declaring variables

document.addEventListener('DOMContentLoaded', function() {
     const form = document.querySelector('form');
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        let weight = parseFloat(document.getElementById('weight').value);
        let height = parseFloat(document.getElementById('height').value);
        let bmiCategory;

        let bmi = weight / (height ** 2);

        if (bmi < 18.5) {
            bmiCategory = 'Underweight';
        } else if (bmi >= 18.5 && bmi < 25) {
            bmiCategory = 'Normal weight';
        } else if (bmi >= 25 && bmi < 30) {
            bmiCategory = 'Overweight';
        } else {
            bmiCategory = 'Obese';
        }

         // Remove previous result if any
        let oldResult = document.getElementById('bmiResult');
        if (oldResult) oldResult.remove();

        // Show result
        let result = document.createElement('p');
        result.id = 'bmiResult';
        result.innerHTML = `Your BMI is: ${bmi.toFixed(2)} and you are classified as ${bmiCategory}`;
        form.appendChild(result);
    });
});

/*let weight = parseInt(document.getElementById ('weight').value);
let height = parseFloat(document.getElementById ('height').value);
let gender = document.getElementsByClassName ('gender');
let bmiCategory;

calculating BMI
let bmi = weight / height ** 2;

alert(`Your BMI is: ${bmi.toFixed(2)} and you are classified as ${bmiCategory}`);*/