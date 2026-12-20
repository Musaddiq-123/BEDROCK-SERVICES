
(function () {
  var FORMSPREE_URL = "https://formspree.io/f/xaejpqzr";

  var form = document.getElementById("quote-form");
  var out = document.getElementById("out");
  var msg = document.getElementById("msg");
  var status = document.getElementById("copy-status");
  var submitBtn = document.getElementById("f-submit");

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!form.reportValidity()) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending quote...";
    status.textContent = "";

    try {
      var response = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: new FormData(form),
        headers: {
          "Accept": "application/json"
        }
      });

      var result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.errors
            ? result.errors.map(function (item) {
                return item.message;
              }).join(", ")
            : "Submission failed."
        );
      }

      out.hidden = false;
      out.querySelector("p").textContent =
        "Thank you! Your quote request has been sent successfully. Bedrock Property Services will contact you soon.";

      msg.hidden = true;
      document.getElementById("wa-link").hidden = true;
      document.getElementById("copy-btn").hidden = true;

      status.textContent = "";
      form.reset();

      out.scrollIntoView({ block: "nearest" });

    } catch (error) {
      out.hidden = false;
      out.querySelector("p").textContent =
        "Sorry, your request could not be sent. Please try again.";

      status.textContent = error.message;
      out.scrollIntoView({ block: "nearest" });

    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Prepare my request";
    }
  });
})();
