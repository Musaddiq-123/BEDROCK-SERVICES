
(function () {
  var form = document.getElementById("quote-form");
  var button = document.getElementById("f-submit");
  var out = document.getElementById("out");
  var status = document.getElementById("copy-status");

  if (!form) {
    console.error("Bedrock quote form not found.");
    return;
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!form.reportValidity()) return;

    button.disabled = true;
    button.textContent = "Sending...";

    out.hidden = false;
    out.querySelector("p").textContent = "Sending your request...";

    try {
      var response = await fetch(
        "https://formspree.io/f/xaejpqzr",
        {
          method: "POST",
          body: new FormData(form),
          headers: {
            Accept: "application/json"
          }
        }
      );

      var result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.errors
            ? result.errors.map(function (e) {
                return e.message;
              }).join(", ")
            : "Formspree rejected the submission."
        );
      }

      out.querySelector("p").textContent =
        "Thank you! Your quote has been submitted successfully.";

      status.textContent = "";
      form.reset();

    } catch (error) {
      out.querySelector("p").textContent =
        "Your quote could not be sent.";

      status.textContent = error.message;
      console.error("Bedrock form error:", error);

    } finally {
      button.disabled = false;
      button.textContent = "Prepare my request";
      out.scrollIntoView({ block: "nearest" });
    }
  });
})();
