// ==UserScript==
// @name         Planner - kopiowarka alertów
// @namespace    http://tampermonkey.net/
// @version      v1.0
// @description  Po co przepisywać ręcznie, jak można kopiować?
// @author       made by Mateusz Pyrzanowski
// @match        https://pbirsprod-nordea.msappproxy.net/*
// @icon         https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE2MTPsa606J3MXlz4hjqc0IAvmNvX2CS3ew&s
// @grant        none
// ==/UserScript==

(function () {
  "use strict";

  const copyBtn = {
    id: "copyBtn",
    constStyle: `
        position: fixed;
        bottom: 50px;
        padding: 10px;
        left: 15px;
        background-color: rgb(19, 122, 1);
        border: 5px solid rgb(1, 72, 6);
        border-radius: 15px;
        z-index: 999999 !important;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
        font-size: 16px;
        font-weight: bold;
        color: #000000;
        visibility: visible;
        transition: all 0.5s ease ;`,
    opacity: 0.25,
    setProperties(event, element, parent = "") {
      if (event == "out") {
        element.style.opacity = this.opacity;
      } else if (event == "in") {
        element.style.opacity = 1;
      } else if (event == "set") {
        parent.appendChild(element);
        element.innerText = "KOPIUJ";
        element.id = this.id;
        element.style.cssText = this.constStyle;
        element.style.opacity = this.opacity;
      }
    },
  };
  // Tworzenie przycisku
  let cpBtn = document.createElement("button");

  let copyText;

  function setButton() {
    setTimeout(() => {
      let parent = document.querySelector(".report");

      if (parent) {
        copyBtn.setProperties("set", cpBtn, parent);
      } else {
        setButton();
      }
    }, 200);
  }

  window.onload = function () {
    setButton();
  };

  cpBtn.addEventListener("mouseleave", function () {
    copyBtn.setProperties("out", cpBtn);
  });

  cpBtn.addEventListener("mouseover", function () {
    copyBtn.setProperties("in", cpBtn);
  });

  cpBtn.onclick = function () {
    let iframe = document.querySelector("iframe.viewer.pbi-frame");
    let innerDoc = iframe.contentDocument || iframe.contentWindow.document;

    let numbers = innerDoc.querySelectorAll(
      ".mid-viewport .prefix-cell + .main-cell",
    );

    let column4eye = innerDoc.querySelector(".top-viewport .prefix-cell + .main-cell + .main-cell");

    let numbers4eye = innerDoc.querySelectorAll(
      ".mid-viewport .prefix-cell + .main-cell + .main-cell",
    );

    if (numbers.length !== 0) {
      for (let i = 0; i < numbers.length - 2; i++) {
        if (i !== numbers.length - 3) {
          if (!copyText) {
            copyText = numbers[i].textContent.replace(",", "") + "\t";
          } else {
            copyText += numbers[i].textContent.replace(",", "") + "\t";
          }
        } else {
          copyText += numbers[i].textContent.replace(",", "");
        }
      }
    } else {
      console.log("Nie udało się zadeklarować zmiennej numbers");
    }

    if (
      numbers4eye.length !== 0 &&
      !column4eye.innerText.includes("L1 Matches 4 eyes") &&
      !column4eye.innerText.includes("L2 matches 4 eyes")
    ) {
      for (let j = 0; j < numbers4eye.length - 2; j++) {
        if (j == 0) {
          copyText += "\n" + numbers4eye[j].textContent.replace(",", "") + "\t";
        } else if (j !== numbers4eye.length - 3) {
          copyText += numbers4eye[j].textContent.replace(",", "") + "\t";
        } else {
          copyText += numbers4eye[j].textContent.replace(",", "");
        }
      }
      navigator.clipboard.writeText(copyText);
      copyText -= copyText;
    } else {
      navigator.clipboard.writeText(copyText);
      copyText -= copyText;
    }
  };
})();

