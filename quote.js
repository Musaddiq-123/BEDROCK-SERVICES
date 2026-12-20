
(function () {
  var SERVICE_ID = "service_ieveg9r";
  var TEMPLATE_ID = "template_8k1l2yg";
  var PUBLIC_KEY = "mNLEHHUx5SXLixM41";

  emailjs.init({
    publicKey: PUBLIC_KEY
  });

  var form = document.getElementById("quote-form");
  var out = document.getElementById("out");
  var status = document.getElementById("copy-status");
  var message = out.querySelector("p");
  var submitBtn = form.querySelector('[type="submit"]');
  var originalButtonText = submitBtn.textContent;

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!form.reportValidity()) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    out.hidden = false;
    message.textContent = "Sending your quote request...";
    status.textContent = "";

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form);

      message.textContent =
        "Thank you! Your quote request has been sent successfully. Bedrock Property Services will contact you soon.";

      form.reset();

    } catch (error) {
      console.error("EmailJS error:", error);

      message.textContent =
        "Sorry, your request could not be sent. Please try again.";

      status.textContent = "Please try again later.";
    }

    submitBtn.disabled = false;
    submitBtn.textContent = originalButtonText;

    out.scrollIntoView({ block: "nearest" });
  });
})();
