// ==UserScript==
// @name         Color data full
// @namespace    http://tampermonkey.net/
// @version      2026-05-26
// @description  Kolorowanie outcome, check name i listy z outcome'mami
// @author       Mateusz Pyrzanowski
// @match        https://app.example.local/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=example.local
// @grant        none
// ==/UserScript==

(function () {
  "use strict";
  // --------------------------------------- USTAWIENIA SKRYPTU ----------------------------------------------------  //
  // Co podświetlać
  // true - podświetlać
  // false - nie podświetlać
  const Settings = {
    // Co ma się podświetlać w liscie outcome'ów
    OutcomeList: {
      All: true,
      NO: true,
      NI: true,
      NV: true,
      NL: true,
      Escalate: true,
    },
    // Które outcome'y mają się podświetlać po wybraniu
    Outcome: {
      All: true,
      NO: true,
      NI: true,
      NV: true,
      NL: true,
      Escalate: true,
    },
    // Co ma być wykrywane w Check Name
    CheckName: {
      All: true,
      NO: true,
      NI: true,
      NV: true,
      NL: true,
    },
    // Kolory podświetleń
    bgcNO: "#925b09",
    bgcNI: "#1a79e6",
    bgcNV: "#0bcaba",
    bgcNL: "#ffae00",
    bgcEscalate: "palevioletred",
    //--------------------------------------------------------------------------------------------------------------//

    // -----------------------------FRAZY DO PODŚWIETLENIA - można edytować ----------------------------------------//
    Outcomes: [
      [
        "NO - Name Mismatch and No Geographic Connection",
        "NO - Name and Registration Number Mismatch",
        "NO - No Geographic Connection and Registration Number Mismatch",
      ],
      [
        "NI - Name and Gender Mismatch",
        "NI - Name and Date of Birth Mismatch",
        "NI - Name Mismatch and No Geographic Connection",
        "NI - Gender Mismatch and Date of Birth Mismatch",
        "NI - Gender Mismatch and No Geographic Connection",
        "NI - Date of Birth Mismatch and No Geographic Connection",
      ],
      [
        "NV - Name and IMO Mismatch",
        "NV - Name Mismatch and No Geographic Connection",
        "NV - IMO Mismatch and No Geographic Connection",
      ],
      ["NL - Coincidental Match and No Geographic Connection"],
      ["Escalate to L2"],
    ],
    CheckNames: [
      ["Entity Name"],
      ["PEP Name", "RCA Name", "Individual Name", "Individual Name"],
      ["Ship Name", "Vessel"],
      [
        "Location City Name",
        "Location Subregion Name",
        "Location Country Name",
        "Location Region Name",
        "Location ISO",
        "Location Port Name",
        "Location Airport Name",
        "Location Freetrade Name",
      ],
    ],
    // --------------------------------------------------------------------------------------------------------------//
    StyleCSS: `border-radius: 5px;
    padding: 2px;
    font-weight: bold;`,
    OutcomeColor(category, elements) {
      let isOn;
      let phrases;
      let backgrounds = [
        this.bgcNO,
        this.bgcNI,
        this.bgcNV,
        this.bgcNL,
        this.bgcEscalate,
      ];

      if (category == "outcome") {
        if (this.Outcome.All) {
          isOn = [
            this.Outcome.NO,
            this.Outcome.NI,
            this.Outcome.NV,
            this.Outcome.NL,
            this.Outcome.Escalate,
          ];
          phrases = this.Outcomes;
        } else {
          isOn = [false];
        }
      } else if (category == "outcomeList") {
        if (this.OutcomeList.All) {
          isOn = [
            this.OutcomeList.NO,
            this.OutcomeList.NI,
            this.OutcomeList.NV,
            this.OutcomeList.NL,
            this.OutcomeList.Escalate,
          ];
          phrases = this.Outcomes;
        } else {
          isOn = [false];
        }
      } else if (category == "checkName") {
        if (this.CheckName.All) {
          isOn = [
            this.CheckName.NO,
            this.CheckName.NI,
            this.CheckName.NV,
            this.CheckName.NL,
          ];
          phrases = this.CheckNames;
        } else {
          isOn = [false];
        }
      }
      for (let k = 0; k < isOn.length; k++) {
        if (isOn[k]) {
          for (let i = 0; i < elements.length; i++) {
            for (let j = 0; j < phrases[k].length; j++) {
              if (elements[i].innerText.includes(phrases[k][j])) {
                if (category != "outcomeList") {
                  elements[i].innerHTML = elements[i].innerHTML.replace(
                    phrases[k][j],
                    "<span>" + phrases[k][j] + "</span>",
                  );
                  elements[i].firstElementChild.style.cssText = this.StyleCSS;
                  elements[i].firstElementChild.style.backgroundColor =
                    backgrounds[k];
                  elements[i].firstElementChild.style.color = "#f3f8fb";
                  elements[i].firstElementChild.style.boxShadow = "2px 2px 4px #666"
                  elements[i].firstElementChild.style.wordBreak = "break-word";
                } else {
                  elements[i].style.backgroundColor = backgrounds[k];
                }
              }
            }
          }
        }
      }
    },
  };

  // ----------------------------------------------------------------------------------------------------------- //

  let timeLimiter = 0;

  function dataColor() {
    let checker_1 = document.querySelector(
      "#matchListTable1 tbody .checkNameField",
    );
    let checker_2 = document.querySelector(
      "#matchListTable4Eyes tbody .checkNameField",
    );

    setTimeout(() => {
      if (!(checker_1 || checker_2) && timeLimiter <= 80) {
        dataColor();
        timeLimiter++;
        return;
      } else if (timeLimiter < 80) {
        let checkName = document.querySelectorAll("thead + tbody .checkNameField");
        let outcome = document.querySelectorAll("thead + tbody .matchOutcomeField");
        let outcomeList = document.querySelectorAll(
          "#outcomeSelector option",
        );
        Settings.OutcomeColor("outcome", outcome);
        Settings.OutcomeColor("checkName", checkName);
        Settings.OutcomeColor("outcomeList", outcomeList);
      }
    }, 200);
  }
  dataColor();
  document.onclick = function () {
    if (
      !document.querySelectorAll("thead + tbody .checkNameField").firstElementChild
    ) {
      dataColor();
    }
  };
})();

