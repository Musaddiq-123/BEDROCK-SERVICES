(function () {
  // WhatsApp number in international format, no plus or spaces.
  var WHATSAPP_NUMBER = "2349130886052";

  var form = document.getElementById("quote-form");
  var out = document.getElementById("out");
  var msg = document.getElementById("msg");
  var copyBtn = document.getElementById("copy-btn");
  var waLink = document.getElementById("wa-link");
  var status = document.getElementById("copy-status");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.reportValidity()) { return; }
    var v = function (id) { return document.getElementById(id).value.trim(); };
    var lines = [
      "Hello Bedrock Property Services, I would like a quote.",
      "",
      "Name: " + v("f-name"),
      "Property: " + v("f-type"),
      "Service: " + v("f-service"),
      "Area: " + v("f-area")
    ];
    if (v("f-size")) { lines.push("Size: " + v("f-size")); }
    if (v("f-date")) { lines.push("Preferred date: " + v("f-date")); }
    if (v("f-notes")) { lines.push("Notes: " + v("f-notes")); }
    var text = lines.join("\n");
    msg.textContent = text;
    status.textContent = "";
    waLink.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
    out.hidden = false;
    out.scrollIntoView({ block: "nearest" });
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
      status.textContent = "Message selected. Copy it from your keyboard or menu.";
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
