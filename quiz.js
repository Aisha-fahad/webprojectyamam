document.getElementById("styleQuiz").addEventListener("submit", function(e) {
  e.preventDefault(); 

  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = ""; 

  let allAnswered = true;

  const rows = document.querySelectorAll(".quiz-row");

  rows.forEach(row => {
    const radios = row.querySelectorAll('input[type="radio"]');

    if (radios.length === 0) return;

    const checked = row.querySelector('input[type="radio"]:checked');

    if (!checked) {
      allAnswered = false;
    }
  });

  if (!allAnswered) {
    alert("Please answer all questions before submitting the quiz.");
    return; 
  }

  const personas = { natural: 0, trend: 0, relax: 0, glam: 0 };

  ["natural", "trend", "relax", "glam"].forEach(persona => {
    for (let s = 1; s <= 4; s++) {
      const radios = document.getElementsByName(`s${s}_${persona}`);
      for (let radio of radios) {
        if (radio.checked) {
          personas[persona] += parseInt(radio.value);
        }
      }
    }
  });

  let maxScore = -1;
  let topPersona = "";

  for (let key in personas) {
    if (personas[key] > maxScore) {
      maxScore = personas[key];
      topPersona = key;
    }
  }

  const suggestions = {
    natural: "Organic facials, natural oil hair spa, herbal scalp massage.",
    trend: "Trendy haircuts, highlights, bold colors, creative nail art.",
    relax: "Full body massage, aromatherapy, hot stones, calming facial.",
    glam: "Gel nails, lash lift, premium skincare, professional styling."
  };

  const personaNames = {
    natural: "Natural Beauty",
    trend: "Trend Setter",
    relax: "Relaxation Lover",
    glam: "Glam Queen"
  };

  resultDiv.innerHTML = `
    <h3>Your Style Persona: <strong>${personaNames[topPersona]}</strong></h3>
    <p>${suggestions[topPersona]}</p>
  `;
});
