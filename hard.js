function changeBackgroundColor() {
  const bgcolors = ["black", "white", "aqua"];
  const ranColor = bgcolors[Math.floor(Math.random() * bgcolors.length)];
  const colors = ["white", "black"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.backgroundColor = ranColor;
  document.body.style.color = randomColor;
}

function getGreeting() {
  const hour = new Date().getHours();
  console.log(hour);
  let greeting = "Hello!";

  switch (true) {
    case hour >= 5 && hour < 12:
      greeting = "Good Morning!";
      break;
    case hour >= 12 && hour < 18:
      greeting = "Good Afternoon!";
      break;
    case hour >= 18 && hour < 20:
      greeting = "Good Evening!";
      break;
    default:
      greeting = "Good Night!";
  }

  document.getElementById("greeting").textContent = greeting;
}

window.onload = getGreeting;