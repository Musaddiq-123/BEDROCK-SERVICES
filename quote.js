
(function () {
  var WHATSAPP_NUMBER = "2349130886052";

  var form = document.getElementById("quote-form");
  var out = document.getElementById("out");
  var msg = document.getElementById("msg");
  var copyBtn = document.getElementById("copy-btn");
  var waLink = document.getElementById("wa-link");
  var status = document.getElementById("copy-status");
  var submitBtn = document.getElementById("f-submit");

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!form.reportValidity()) return;

    var get = function (id) {
      return document.getElementById(id).value.trim();
    };

    var data = {
      name: get("f-name"),
      type: get("f-type"),
      service: get("f-service"),
      area: get("f-area"),
      size: get("f-size"),
      date: get("f-date"),
      notes: get("f-notes")
    };

    var lines = [
      "Hello Bedrock Property Services, I would like a quote.",
      "",
      "Name: " + data.name,
      "Property: " + data.type,
      "Service: " + data.service,
      "Area: " + data.area,
      "Size: " + (data.size || "Not provided"),
      "Preferred date: " + (data.date || "Not provided"),
      "Notes: " + (data.notes || "None")
    ];

    var text = lines.join("\n");

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending request...";
    status.textContent = "";
    out.hidden = false;
    msg.textContent = text;

    try {
      var response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      var result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Submission failed.");
      }

      waLink.href =
        "https://wa.me/" + WHATSAPP_NUMBER +
        "?text=" + encodeURIComponent(text);

      status.textContent =
        "Email: " + (result.emailSent ? "Sent" : "Not sent") +
        " | WhatsApp: " + (result.whatsappSent ? "Sent" : "Not sent");

      if (result.emailSent && result.whatsappSent) {
        status.textContent += " | Your request was submitted successfully.";
        form.reset();
      }

    } catch (error) {
      status.textContent =
        "We couldn't complete your request. Please try again.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Prepare my request";
      out.scrollIntoView({ block: "nearest" });
    }
  });

  copyBtn.addEventListener("click", function () {
    navigator.clipboard.writeText(msg.textContent)
      .then(function () {
        status.textContent = "Copied.";
      })
      .catch(function () {
        status.textContent = "Please select and copy the message.";
      });
  });
})();
