$(document).ready(function() {

  let users = {}; 

  $(".tab-btn").click(function() {
    const tab = $(this).data("tab");
    $(".tab-btn").removeClass("active");
    $(this).addClass("active");

    $(".form-box").removeClass("active");
    $("#" + tab + "Form").addClass("active");
    $(".form-message").text(""); 
  });

  $("#regPassword").on("input", function() {
    const pass = $(this).val();
    const strengthBar = $("#passwordStrength");

    if (pass.length < 6) {
      strengthBar.css({"background":"red","width":"33%"});
    } else if (pass.length < 10) {
      strengthBar.css({"background":"orange","width":"66%"});
    } else {
      strengthBar.css({"background":"green","width":"100%"});
    }

    $("#registerForm .form-message").text("");
  });

  $("#registerForm").submit(function(e) {
    e.preventDefault();

    const name = $("#regName").val().trim();
    const email = $("#regEmail").val().trim();
    const password = $("#regPassword").val();
    const confirm = $("#regConfirm").val();
    const msg = $(".form-message", this);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !password || !confirm) {
      msg.css("color","red").text("Please fill all required fields.");
      return;
    }

    if (!emailRegex.test(email)) {
      msg.css("color","red").text("Invalid email format.");
      return;
    }

    if (password !== confirm) {
      msg.css("color","red").text("Passwords do not match.");
      return;
    }

    users[email] = { name: name, password: password };

    msg.css("color", "green").text("Registration successful!");
    $("#registerForm")[0].reset();
    $("#passwordStrength").css("width","0");
  });

  $("#loginForm input").on("input", function() {
    $("#loginForm .form-message").text("");
  });

  $("#loginForm").submit(function(e) {
    e.preventDefault();
    const email = $("#loginEmail").val().trim();
    const password = $("#loginPassword").val();
    const msg = $(".form-message", this);

    if (users[email] && users[email].password === password) {
      msg.css("color", "green").text("Login successful!");
      setTimeout(() => {
        window.location.href = "../part 2/index.html";
      }, 500);
    } else {
      msg.css("color", "red").text("Incorrect email or password.");
    }
  });

});
