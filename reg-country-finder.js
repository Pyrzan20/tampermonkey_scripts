// ==UserScript==
// @name         Registration county finder
// @namespace    http://tampermonkey.net/
// @version      2026-05-28
// @description  Łatwiej znaleźć = szybciej procesować
// @author       Mateusz Pyrzanowski
// @match        https://app.example.local/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=example.local
// @grant        none
// ==/UserScript==

(function () {
  "use strict";

  const rowsToFind = ["COUNTRY OF REGISTRATION"];
  let limiter = 0;
  let timeoutID;

  function checkrowName() {
    let rowName = document.querySelectorAll(".entityFieldCell");
    let matchReason = document.querySelector("thead + tbody .checkNameField");

    if (rowName.length !== 0 && matchReason) {
      if (
        rowName[3].nextElementSibling.textContent.includes("Corporate") &&
        !matchReason.innerText.includes("Ship") &&
        !matchReason.innerText.includes("Vessel")
      ) {
        for (let i = 0; i < rowsToFind.length; i++) {
          for (let j = 0; j < rowName.length; j++) {
            if (
              rowName[j].textContent.includes(rowsToFind[i]) &&
              !rowName[j].nextElementSibling.textContent.includes("UNKNOWN") &&
              rowName[j].nextElementSibling.textContent !== " " &&
              rowName[j].nextElementSibling.textContent.toString().length !==
                0 &&
              !rowName[j].nextElementSibling.textContent.includes(
                "(Unknown country code)",
              )
            ) {
              rowName[3].nextElementSibling.style.fontWeight = "Bold";
              // rowName[3].nextElementSibling.style.color = "green";

              rowName[j].style.textAlign = "right";
              rowName[j].style.fontWeight = "Bold";
              rowName[j].nextElementSibling.style.fontWeight = "Bold";
              rowName[j].nextElementSibling.style.backgroundColor = "#CCFF99";
              rowName[j].nextElementSibling.style.paddingLeft = "10px";
              rowName[j].nextElementSibling.style.verticalAlign = "middle";

              if (rowName[j].parentElement.className.includes("even")) {
                rowName[j].nextElementSibling.style.boxShadow =
                  "0px 0px 10px 5px #d7e8f5 inset";
              } else {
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

