// ==UserScript==
// @name         Alert ID input clicker
// @namespace    http://tampermonkey.net/
// @version      2026-08-24
// @description  Autoklik Alert ID w All Alerts
// @author       Mateusz Pyrzanowski
// @match        https://app.example.local/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=example.local
// @grant        none
// @run-at       document-end

// ==/UserScript==

(function () {
  "use strict";
  const shortcut = "b"; //Klawisz, który będzie skrótem klawiszowym do aktywacji skryptu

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
      copiedId = copiedId.trim();

      if (copiedId.length == 21) {
        alertIdInput.value = copiedId;
      }      

      let alertIdTable = document.querySelector(".alertIdField.sorting_1");
      let alertStatus = document.querySelector("thead + tbody .statusCodeField");

      if (
        alertIdTable.innerText == alertIdInput.value &&
        alertStatus.innerText == "level_2_pending"
      ) {
        alertIdTable.lastElementChild.click();
      } else if (
        alertIdTable.innerText == alertIdInput.value &&
        alertStatus.innerText !== "level_2_pending"
      ) {
        console.log("skip");
      } else {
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
  
  document.onkeydown = (e) => {
    if (e.key == shortcut) {
      findID();
    }
  };
})();

