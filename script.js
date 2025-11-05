let speed = 0;
const maxSpeed = 200; // km/h
const needle = document.getElementById("needle");
const speedDisplay = document.getElementById("speedDisplay");

// Convert speed to angle (from -90° to +90°)
function updateNeedle() {
  const angle = (speed / maxSpeed) * 180 - 90;
  needle.style.transform = `rotate(${angle}deg)`;
  speedDisplay.textContent = `${speed} km/h`;
}

function accelerate() {
  if (speed < maxSpeed) {
    speed += 10;
    updateNeedle();
  }
}

function brake() {
  if (speed > 0) {
    speed -= 10;
    updateNeedle();
  }
}

function resetSpeed() {
  speed = 0;
  updateNeedle();
}

// initialize
updateNeedle();
