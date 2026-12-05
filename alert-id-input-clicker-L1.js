// ==UserScript==
// @name         Alert ID input clicker
// @namespace    http://tampermonkey.net/
// @version      2026-07-29
// @description  Autoklik Alert ID w All Alerts
// @author       Mateusz Pyrzanowski
// @match        https://app.example.local/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=example.local
// @grant        none
// @run-at       document-end

// ==/UserScript==

(function () {
  "use strict";
  let alertIdInput;
  const findID = async function () {
    alertIdInput = document.querySelector(
      "#NORDWLMCSS_AlertsSearch__WLM_AlertsSearch_AlertID_2",
    );
    let alertArea = document.querySelector(
      ".dataTableCell.panelOpen",
    );

    if (alertIdInput) {
      let copiedId = await navigator.clipboard.readText();
      alertIdInput.value = copiedId.trim();
      alertIdInput.focus();
      alertIdInput.setAttribute("readonly", "");

      let alertIdTable = document.querySelector(".alertIdField.sorting_1");
      let alertStatus = document.querySelector("thead + tbody .statusCodeField");

      if (
        alertIdInput.value.length == 21 &&
        alertIdTable.innerText == alertIdInput.value &&
        (alertStatus.innerText == "Level_1_new" ||
          alertStatus.innerText == "Level_1_review_requested")
      ) {
        alertIdTable.lastElementChild.click();
      } else if (
        alertIdInput.value.length == 21 &&
        alertIdTable.innerText == alertIdInput.value &&
        (alertStatus.innerText != "Level_1_new" ||
          alertStatus.innerText != "Level_1_review_requested")
      ) {
        console.log("skip");
      } else if (alertIdInput.value.length == 21) {
        document.querySelector("#Search").click();
      }

      alertArea.onclick = (event) => {
        if (
          event.target !== alertArea &&
          alertIdInput.getAttribute("readonly")
        ) {
          alertIdInput.removeAttribute("readonly");
        } else {
          alertIdInput.removeAttribute("readonly");
        }

        alertIdInput.focus();
      };
    } else {
      alertIdInput = document.querySelector(
        "#NORDWLMCSS_AlertsSearch__WLM_AlertsSearch_AlertID_2",
      );
    }
  };

  window.onfocus = () => {
    findID();
  };
  document.onkeydown = (e) => {
    if (e.key == "b") {
      findID();
    }
  };
})();

