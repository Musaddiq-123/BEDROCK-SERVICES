
(function () {
  var WHATSAPP_NUMBER = "+2349130886052" "+2348025282808;
  var FORMSPREE_URL = "https://formspree.io/f/xaejpqzr";

  var form = document.getElementById("quote-form");
  var out = document.getElementById("out");
  var msg = document.getElementById("msg");
  var copyBtn = document.getElementById("copy-btn");
  var waLink = document.getElementById("wa-link");
  var status = document.getElementById("copy-status");

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!form.reportValidity()) return;

    var v = function (id) {
      return document.getElementById(id).value.trim();
    };

    var lines = [
      "Hello Bedrock Property Services, I would like a quote.",
      "",
      "Name: " + v("f-name"),
      "Property: " + v("f-type"),
      "Service: " + v("f-service"),
      "Area: " + v("f-area")
    ];

    if (v("f-size")) lines.push("Size: " + v("f-size"));
    if (v("f-date")) lines.push("Preferred date: " + v("f-date"));
    if (v("f-notes")) lines.push("Notes: " + v("f-notes"));

    var text = lines.join("\n");

    var submitBtn = document.getElementById("f-submit");
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending request...";

    try {
      var response = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: new FormData(form),
        headers: {
          "Accept": "application/json"
        }
      });

      if (!response.ok) {
        throw new Error("Email submission failed");
      }

      msg.textContent = text;
      status.textContent = "Your quote request has been sent to our email.";
      waLink.href =
        "https://wa.me/" + WHATSAPP_NUMBER +
        "?text=" + encodeURIComponent(text);

      out.hidden = false;
      out.scrollIntoView({ block: "nearest" });

    } catch (error) {
      status.textContent =
        "We couldn't send your request. Please try again.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Prepare my request";
    }
  });

  function selectMessage() {
    var range = document.createRange();
    range.selectNodeContents(msg);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  copyBtn.addEventListener("click", function () {
    var text = msg.textContent;

    var fallback = function () {
      selectMessage();
      status.textContent =
        "Message selected. Copy it from your keyboard or menu.";
    };

    try {
      navigator.clipboard.writeText(text).then(function () {
        status.textContent = "Copied.";
      }, fallback);
    } catch (err) {
      fallback();
    }
  });
})();
