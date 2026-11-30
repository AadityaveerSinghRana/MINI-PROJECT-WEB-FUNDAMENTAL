function calculateBMI() {
  const weightInput = document.getElementById('weightInput');
  const heightInput = document.getElementById('heightInput');
  const errorMessage = document.getElementById('inputError');
  const weight = Number(weightInput.value);
  const heightInCm = Number(heightInput.value);

  if (
    !weightInput.value ||
    !heightInput.value ||
    !Number.isFinite(weight) ||
    !Number.isFinite(heightInCm) ||
    weight < 1 ||
    weight > 300 ||
    heightInCm < 30 ||
    heightInCm > 250
  ) {
    errorMessage.textContent = 'Enter a weight from 1 to 300 kg and a height from 30 to 250 cm.';
    errorMessage.hidden = false;
    return;
  }

  errorMessage.hidden = true;
  const heightInMeters = heightInCm / 100;
  const bmi = weight / (heightInMeters * heightInMeters);
  let category;
  let badgeClass;

  if (bmi < 18.5) {
    category = 'Underweight';
    badgeClass = 'underweight';
  } else if (bmi < 25) {
    category = 'Normal Weight';
    badgeClass = 'normal';
  } else if (bmi < 30) {
    category = 'Overweight';
    badgeClass = 'overweight';
  } else {
    category = 'Obesity';
    badgeClass = 'obese';
  }

  document.getElementById('bmiValue').textContent = bmi.toFixed(1);
  const categoryBadge = document.getElementById('categoryBadge');
  categoryBadge.textContent = category;
  categoryBadge.className = `category-badge ${badgeClass}`;
  document.getElementById('resultBox').classList.add('active');
}

function resetForm() {
  document.getElementById('weightInput').value = '';
  document.getElementById('heightInput').value = '';
  document.getElementById('inputError').hidden = true;
  document.getElementById('bmiValue').textContent = '--';
  const categoryBadge = document.getElementById('categoryBadge');
  categoryBadge.textContent = '--';
  categoryBadge.className = 'category-badge';
  document.getElementById('resultBox').classList.remove('active');
}