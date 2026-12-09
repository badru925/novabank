window.transferMoney = function () {
  const button = document.querySelector(".transfer-button");
  const message = document.querySelector("#transfer-message");

  // Show loading
  button.disabled = true;
  button.textContent = "Processing...";

  message.textContent = "";

  setTimeout(function () {
    button.disabled = false;
    button.textContent = "Transfer Money";

    message.textContent =
      "⚠️ This is just a demo. No actual money will be transferred.";
  }, 2000);
};
