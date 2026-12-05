// ==UserScript==
// @name         Alert date checker
// @namespace    http://tampermonkey.net/
// @version      2026-05-26
// @description  Sprawdzanie daty alertu męczy. Niech skrypcik sprawdza.
// @author       Mateusz Pyrzanowski
// @match        https://app.example.local/*
// @icon         https://cdn.example.local/favicon.png
// @grant        none
// @run-at document-end

// ==/UserScript==

(function () {
  "use strict";
  const SETTING = {
    alertDate: "",
  };
  setTimeout(() => {
    let date = new Date();
    let todayDate =
      "0" +
      date.getDate() +
      "." +
      ("0" + (date.getMonth() + 1)) +
      "." +
      date.getFullYear();

    let alertID = document.querySelector("#mainContent");
    let alertTypeText = alertID.lastElementChild.innerText;
    let alertTypes = [
      ["BATCH", "RT", "SL"],
      ["WCB", "WCR", "WCS"],
    ];
    let alertTypeIndex = alertTypes[0].indexOf(alertTypeText);
    if (alertID.lastElementChild) {
      let tempText = alertID.innerText;
      let wcb;

      if (tempText.indexOf(" -") != -1) {
        wcb = tempText.slice(
          tempText.indexOf(alertTypes[1][alertTypeIndex]),
          tempText.indexOf(" -"),
        );
      } else {
        wcb = tempText.slice(
          tempText.indexOf(alertTypes[1][alertTypeIndex]),
          tempText.indexOf(alertTypes[1][alertTypeIndex]) + 21,
        );
      }

      const wcbDay = wcb[7] + wcb[8];
      const wcbMonth = wcb[5] + wcb[6];
      const wcbYear = `20${wcb[3]}${wcb[4]}`;
      const wcbDate = `${wcbDay}.${wcbMonth}.${wcbYear}`;
      console.log(wcbDate == todayDate);

      // Do łatwiejszego liczenia indeksów:
      //  ['W', 'C', 'B', '2', '7', '3', '6', '2', '9', '0', '0', '0', '0', '8', '2', '3', '2', '4', '9', '6', '1']

      // Wrzucenie ID alertu w span
      alertID.innerHTML = alertID.innerHTML.replace(
        wcb,
        `<span id="alertNumber">${wcb}</span>`,
      );
      // modyfikacja ID alertu w spanie na datę w czytelnym formacie
      alertID.innerHTML = alertID.innerHTML.replace(
        wcb.substring(3, 8),
        " <u>" + wcbDate + "</u> ",
      );

      // Stylowanie spana
      let alertNumber = document.querySelector("#alertNumber");
      alertNumber.style.transition = ".3s";
      alertNumber.title = `Skopiuj ${wcb}`;
      alertNumber.style.padding = "10px";
      alertNumber.style.borderRadius = "10px";
      alertNumber.style.borderLeft = "1px solid";
      alertNumber.style.borderTop = "1px solid";
      alertNumber.style.cursor = "pointer";
      alertNumber.style.boxShadow =
        "3px 3px 5px .2px black, 0 0 5px .2px inset";
      alertNumber.style.display = "inline-block";

      // kopiowanie po kliknięciu z efektem kliknięcia
      alertNumber.onclick = function () {
        navigator.clipboard.writeText(wcb);
        alertNumber.style.scale = "98%";

        setTimeout(() => {
          alertNumber.style.scale = "100%";
        }, 300);
      };
    }
  }, 1200);
})();

