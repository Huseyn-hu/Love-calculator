document.getElementById("love-form").addEventListener("submit", function(event) {
  event.preventDefault();

  const name1 = document.getElementById("name1").value.trim();
  const name2 = document.getElementById("name2").value.trim();

  if (!name1 || !name2) {
    alert("Please enter both names.");
    return;
  }

  // Basic score generation
  let score = Math.floor(Math.random() * 51) + 50; 
  // 50 to 100 percent (to make it nicer)

  // Optional modifiers
  const zodiac1 = document.getElementById("zodiac1").value;
  const zodiac2 = document.getElementById("zodiac2").value;

  const goodPairs = {
    "Aries": ["Leo", "Sagittarius"],
    "Taurus": ["Virgo", "Capricorn"],
    "Gemini": ["Libra", "Aquarius"],
    "Cancer": ["Scorpio", "Pisces"],
    "Leo": ["Aries", "Sagittarius"],
    "Virgo": ["Taurus", "Capricorn"],
    "Libra": ["Gemini", "Aquarius"],
    "Scorpio": ["Cancer", "Pisces"],
    "Sagittarius": ["Aries", "Leo"],
    "Capricorn": ["Taurus", "Virgo"],
    "Aquarius": ["Gemini", "Libra"],
    "Pisces": ["Cancer", "Scorpio"]
  };

  // Zodiac bonus
  if (goodPairs[zodiac1] && goodPairs[zodiac1].includes(zodiac2)) {
    score += 10;
  }

  // Clamp max to 100
  if (score > 100) score = 100;

  // Messages
  let message = "";
  if (score > 90) message = "Perfect cosmic match! 🌟💞";
  else if (score > 75) message = "Amazing connection! ❤️‍🔥";
  else if (score > 60) message = "You two have potential! 💗";
  else message = "Love requires effort, but anything is possible 💘";

  // Display result
  document.getElementById("result").classList.remove("hidden");
  document.getElementById("percentage").textContent = score + "%";
  document.getElementById("message").textContent = message;
});
