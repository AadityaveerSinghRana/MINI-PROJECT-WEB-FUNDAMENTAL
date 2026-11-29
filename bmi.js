function calculateBMI() {
      const weightValue = document.getElementById('weightInput').value;
      const heightValue = document.getElementById('heightInput').value;

      const weight = parseFloat(weightValue);
      const heightInCm = parseFloat(heightValue);

      if (!Number.isFinite(weight) || !Number.isFinite(heightInCm) || weight <= 0 || heightInCm <= 0) {
        alert("Please enter valid, positive numbers for both Weight and Height.");
        return;
      }

      const heightInMeters = heightInCm / 100;

      const bmi = weight / (heightInMeters * heightInMeters);

      const formattedBMI = bmi.toFixed(1);

      let category = '';
      let badgeClass = '';

      if (bmi < 18.5) {
        category = 'Underweight';
        badgeClass = 'underweight';
      } else if (bmi >= 18.5 && bmi <= 24.9) {
        category = 'Normal Weight';
        badgeClass = 'normal';
      } else if (bmi >= 25.0 && bmi <= 29.9) {
        category = 'Overweight';
        badgeClass = 'overweight';
      } else {
        category = 'Obese';
        badgeClass = 'obese';
      }

      const resultBox = document.getElementById('resultBox');
      const bmiValueElement = document.getElementById('bmiValue');
      const categoryBadgeElement = document.getElementById('categoryBadge');

      bmiValueElement.innerText = formattedBMI;
      categoryBadgeElement.innerText = category;

      categoryBadgeElement.className = 'category-badge ' + badgeClass;

      resultBox.classList.add('active');
    }

    function resetForm() {
      document.getElementById('weightInput').value = '';
      document.getElementById('heightInput').value = '';

      const resultBox = document.getElementById('resultBox');
      document.getElementById('bmiValue').innerText = '--';
      const categoryBadge = document.getElementById('categoryBadge');
      categoryBadge.innerText = '--';
      categoryBadge.className = 'category-badge';
      resultBox.classList.remove('active');
    }