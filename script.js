function calculate2x2() {
    const inputs = document.querySelectorAll('#matrix2x2 input');
    const values = Array.from(inputs).map(input => parseFloat(input.value));

    if (values.some(isNaN)) {
        alert('Please fill in all fields for the 2x2 matrix.');
        return;
    }

    const [a, b, c, d] = values;
    const determinant = a * d - b * c;

    const resultDiv = document.getElementById('result2x2');
    resultDiv.textContent = `Determinant: ${determinant}`;
    resultDiv.style.opacity = 1;
}

function calculate3x3() {
    const inputs = document.querySelectorAll('#matrix3x3 input');
    const values = Array.from(inputs).map(input => parseFloat(input.value));

    if (values.some(isNaN)) {
        alert('Please fill in all fields for the 3x3 matrix.');
        return;
    }

    const [a, b, c, d, e, f, g, h, i] = values;

    const determinant = (a * e * i) + (b * f * g) + (c * d * h) - (c * e * g) - (b * d * i) - (a * f * h);

    const resultDiv = document.getElementById('result3x3');
    resultDiv.textContent = `Determinant: ${determinant}`;
    resultDiv.style.opacity = 1;
}
