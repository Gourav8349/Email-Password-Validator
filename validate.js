let email = document.querySelector("#email");
let password = document.querySelector("#password");
let form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  let emailans = emailRegex.test(email.value);
  let passwordans = passwordRegex.test(password.value);

  let isValid = true;

  // Email validation
  if (!emailans) {
    document.querySelector("#emailError").textContent = "Incorrect Email";
    document.querySelector("#emailError").style.display = "initial";
    isValid = false;
  } else {
    document.querySelector("#emailError").textContent = "";
    document.querySelector("#emailError").style.display = "none";
  }

  // Password validation
  if (!passwordans) {
    document.querySelector("#passwordError").textContent = 
      "Password must be 8+ chars, include uppercase, lowercase, digit & special char";
    document.querySelector("#passwordError").style.display = "initial";
    isValid = false;
  } else {
    document.querySelector("#passwordError").textContent = "";
    document.querySelector("#passwordError").style.display = "none";
  }

  // If both valid
  if (isValid) {
    let div = document.querySelector("#resultMessage");
    div.innerHTML = ""; // clear previous
    let h1 = document.createElement("h1");
    h1.textContent = "Everything is Correct ✅";
    div.appendChild(h1);

    // Hide form and show success message
    document.querySelector("#hide").style.display = "none";
    document.querySelector("#message").style.display = "block";
  }
});
