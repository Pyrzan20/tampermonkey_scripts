// ==UserScript==
// @name         RR Match checker
// @namespace    http://tampermonkey.net/
// @version      2026-04-29
// @description  Cza se radzić, bo FACP nie umi
// @author       Mateusz Pyrzanowski
// @match        https://app.example.local/*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        none
// ==/UserScript==

(function () {
  "use strict";
  let timerLimit = 0;

  function findRRbutton() {
    if (timerLimit < 20) {
      setTimeout(() => {
        let buttonRR = document.querySelector(
          "#reviewedMatchLink",
        );
        let containers = document.querySelectorAll(
          ".dataTable>tbody>tr>td",
        );
        let outcome = document.querySelector(
          "#sectionContent-section4071 tbody .matchOutcomeField",
        );

        if (buttonRR) {
          let firstMatch = document.querySelector(".rowKeyField > a");
          let wlID = document.querySelector(
            "#alertKeyRow0 > .wpValueCell",
          );

          for (let i = 0; i < containers.length; i++) {
            const element = containers[i];

            element.style.padding = "5px";

            if (outcome.innerText == "Escalate to L2") {
              element.style.boxShadow = "0 2px 8px pink";
              element.style.border = "2px solid pink";
              element.style.borderRadius = "15px";
            } else if (outcome.innerText.includes("NO - ")) {
              element.style.boxShadow = "0 2px 8px #925b09";
              element.style.border = "2px solid #925b09";
              element.style.borderRadius = "15px";
            } else if (outcome.innerText.includes("NI - ")) {
              element.style.boxShadow = "0 2px 8px #1a79e6";
              element.style.border = "2px solid #1a79e6";
              element.style.borderRadius = "15px";
            } else if (outcome.innerText.includes("NL - ")) {
              element.style.boxShadow = "0 2px 8px #ffae00";
              element.style.border = "2px solid #ffae00";
              element.style.borderRadius = "15px";
            } else if (outcome.innerText.includes("NV - ")) {
              element.style.boxShadow = "0 2px 8px #0bcaba";
              element.style.border = "2px solid #0bcaba";
              element.style.borderRadius = "15px";
            }
          }

          if (firstMatch.text !== wlID.textContent) {
            firstMatch.click();
          } else {
            console.log("Te same ID");
          }
        } else {
          timerLimit++;
          findRRbutton();
        }
      }, 200);
    }
  }

  findRRbutton();
})();

