// ==UserScript==
// @name         Mixed data checker
// @namespace    http://tampermonkey.net/
// @version      2026-05-26
// @description  Sprawdza czy Corporate ma Nationality, DOB i Citizenship oraz czy człowiek ma country of registration. Jeśli w ROW ID jest fiński AP, to sprawdza match data
// @author       Mateusz Pyrzanowski
// @match        https://app.example.local/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=example.local
// @grant        none
// ==/UserScript==

(function () {
  "use strict";

  const rowNameCheckCorp = ["NATIONALITY", "DATE/YEAR OF BIRTH", "CITIZENSHIP"];
  const rowNameCheckHuman = ["COUNTRY OF REGISTRATION"];
  let limiter = 0;
  let timeoutID;
  let rows = [];

  function checkrowName() {
    let rowName = document.querySelectorAll(".entityFieldCell");
    let matchReason = document.querySelector("thead + tbody .checkNameField");

    if (rowName.length !== 0 && matchReason) {
      let rowId = document.querySelector(
        "#alertKeyRow0 .entityValueCell",
      );      let zera = 0;

      for (let i = 0; i < rowId.innerText.length; i++) {
        const element = rowId.innerText[i];
        if (element == 0) {
          zera++;
        }
      }
      if (
        (rowName[3].nextElementSibling.textContent.includes("Corporate") &&
          !matchReason.innerText.includes("Ship") &&
          !matchReason.innerText.includes("Vessel")) ||
        (zera >= 5 && matchReason.innerText.includes("Entity") && !matchReason.innerText.includes('Address'))
      ) {
        for (let i = 0; i < rowNameCheckCorp.length; i++) {
          for (let j = 0; j < rowName.length; j++) {
            if (
              rowName[j].textContent.includes(rowNameCheckCorp[i]) &&
              rowName[j].nextElementSibling.textContent !== "UNKNOWN" &&
              rowName[j].nextElementSibling.textContent !== " " &&
              rowName[j].nextElementSibling.textContent.toString().length !==
                0 &&
              !rowName[j].nextElementSibling.textContent.includes(
                "(Unknown country code)",
              )
            ) {
              if (zera >= 5 && matchReason.innerText.includes("Entity") && !rowName[3].nextElementSibling.textContent.includes("Corporate") && !matchReason.innerText.includes('Address')) {
                rowName[4].style.textAlign = "right";
                rowName[4].style.fontWeight = "Bold";
                rowName[4].nextElementSibling.style.fontWeight = "Bold";
                rowName[4].nextElementSibling.style.backgroundColor = "Pink";
                rowName[4].nextElementSibling.style.paddingLeft = "10px";
                rowName[4].nextElementSibling.style.verticalAlign = "middle";
                if (rowName[4].parentElement.className.includes("even")) {
                  rowName[4].nextElementSibling.style.boxShadow =
                    "0px 0px 10px 5px #d7e8f5 inset";
                } else {
                  rowName[4].nextElementSibling.style.boxShadow =
                    "0px 0px 10px 5px #f3f8fb inset";
                }
              }
              rowName[3].style.textAlign = "right";
              rowName[3].style.fontWeight = "Bold";
              rowName[3].nextElementSibling.style.fontWeight = "Bold";
              rowName[3].nextElementSibling.style.backgroundColor = "Pink";
              rowName[3].nextElementSibling.style.paddingLeft = "10px";
              rowName[3].nextElementSibling.style.verticalAlign = "middle";

              rowName[j].style.textAlign = "right";
              rowName[j].style.fontWeight = "Bold";
              rowName[j].nextElementSibling.style.fontWeight = "Bold";
              rowName[j].nextElementSibling.style.backgroundColor = "Pink";
              rowName[j].nextElementSibling.style.paddingLeft = "10px";
              rowName[j].nextElementSibling.style.verticalAlign = "middle";

              if (rowName[j].parentElement.className.includes("even")) {
                rowName[3].nextElementSibling.style.boxShadow =
                  "0px 0px 10px 5px #d7e8f5 inset";
                rowName[j].nextElementSibling.style.boxShadow =
                  "0px 0px 10px 5px #d7e8f5 inset";
              } else {
                rowName[3].nextElementSibling.style.boxShadow =
                  "0px 0px 10px 5px #f3f8fb inset";
                rowName[j].nextElementSibling.style.boxShadow =
                  "0px 0px 10px 5px #f3f8fb inset";
              }
            }
          }
        }
      } else if (
        rowName[3].nextElementSibling.textContent.includes("Personal")
      ) {
        rows.push(rowName[3]);
        for (let i = 0; i < rowNameCheckHuman.length; i++) {
          for (let j = 0; j < rowName.length; j++) {
            if (
              rowName[j].textContent.includes(rowNameCheckHuman[i]) &&
              rowName[j].nextElementSibling.textContent !== "UNKNOWN" &&
              rowName[j].nextElementSibling.textContent !== " " &&
              rowName[j].nextElementSibling.textContent.toString().length !==
                0 &&
              !rowName[j].nextElementSibling.textContent.includes(
                "(Unknown country code)",
              )
            ) {
              rows.push(rowName[j]);

              rowName[3].style.textAlign = "right";
              rowName[3].style.fontWeight = "Bold";
              rowName[3].nextElementSibling.style.fontWeight = "Bold";
              rowName[3].nextElementSibling.style.backgroundColor = "Pink";
              rowName[3].nextElementSibling.style.paddingLeft = "10px";
              rowName[3].nextElementSibling.style.verticalAlign = "middle";

              rowName[j].style.textAlign = "right";
              rowName[j].style.fontWeight = "Bold";
              rowName[j].nextElementSibling.style.fontWeight = "Bold";
              rowName[j].nextElementSibling.style.backgroundColor = "Pink";
              rowName[j].nextElementSibling.style.paddingLeft = "10px";
              rowName[j].nextElementSibling.style.verticalAlign = "middle";

              if (rowName[j].parentElement.className.includes("even")) {
                rowName[3].nextElementSibling.style.boxShadow =
                  "0px 0px 10px 5px #d7e8f5 inset";
                rowName[j].nextElementSibling.style.boxShadow =
                  "0px 0px 10px 5px #d7e8f5 inset";
              } else {
                rowName[3].nextElementSibling.style.boxShadow =
                  "0px 0px 10px 5px #f3f8fb inset";
                rowName[j].nextElementSibling.style.boxShadow =
                  "0px 0px 10px 5px #f3f8fb inset";
              }
            }
          }
        }
      }

      clearTimeout(timeoutID);
    } else {
      if (limiter < 20) {
        timeoutID = setTimeout(() => {
          checkrowName();
          limiter++;
        }, 200);
      } else {
        clearTimeout(timeoutID);
      }
    }
  }

  checkrowName();
})();

