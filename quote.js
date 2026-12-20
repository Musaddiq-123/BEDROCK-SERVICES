
(function () {
  var SERVICE_ID = "service_ieveg9r";
  var TEMPLATE_ID = "template_8k1l2yg";
  var PUBLIC_KEY = "mNLEHHUx5SXLixM41";

  var form = document.getElementById("quote-form");
  var out = document.getElementById("out");

  if (!form || !out) {
    console.error("Quote form or output section not found.");
    return;
  }

  if (!window.emailjs) {
    console.error("EmailJS library has not loaded.");
    alert("Email service failed to load. Please refresh and try again.");
    return;
  }

  emailjs.init({ publicKey: PUBLIC_KEY });

  var status = document.getElementById("copy-status");
  var message = out.querySelector("p");
  var submitBtn = form.querySelector('[type="submit"]');

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!form.reportValidity()) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    out.hidden = false;
    message.textContent = "Sending your quote request...";

    if (status) status.textContent = "";

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form);

      message.textContent =
        "Your quote request has been sent successfully. Bedrock Property Services will contact you soon.";

      form.reset();

    } catch (error) {
      console.error("EmailJS error:", error);

      message.textContent =
        "Your request could not be sent.";

      if (status) {
        status.textContent =
          error.text || error.message || "Check the browser console for the error.";
      }

    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Submit Quote";
      out.scrollIntoView({ block: "nearest" });
    }
  });
})();
