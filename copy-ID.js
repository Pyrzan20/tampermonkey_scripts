// ==UserScript==
// @name         Copy ID
// @namespace    http://tampermonkey.net/
// @version      23.09.2026
// @description  Znajduje ID w alercie i pozwala je kopiować po kliknięciu
// @author       Mateusz Pyrzanowski
// @match        https://app.example.local/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=example.local
// @grant        none
// @run-at       document-end

// ==/UserScript==

(function () {
  function addCopyID() {
    let IDs_with_prefix = [];

    ("use strict");
    const mainPrefixes = ["prefix_FI", "prefix_NO", "prefix_DK", "prefix_SE", "prefix_GB", "prefix_CN", "prefix_GKYC", "prefix_LPA"];
    const apPrefixes = [
      "prefix_NF",
      "prefix_AYC",
      "prefix_NP",
      "prefix_IB",
      "prefix_KYCO",
      "prefix_LP",
      "prefix_AQ",
      "prefix_ALFA5",
      "GKYC",
    ];
    const ID_main_top =
      document.querySelector(
        "#topButtonBar1",
      ) ||
      document.querySelector(
        "#customerNameButton1",
      ) ||
      document.querySelector(
        "#boNameButton4Eyes",
      ) ||
      document.querySelector(
        "#topButtonBar4Eyes",
      );

    const BO_Relationships_IDs = document.querySelectorAll(
      "#relationshipsTable tbody .boSubjectIdCell",
    );

    for (let i = 0; i < BO_Relationships_IDs.length; i++) {
      const element = BO_Relationships_IDs[i];
      if (element) {
        if (!element.innerText.includes("Subject ID")) {
          IDs_with_prefix.push(element);
        }
      }
    }

    const details_IDs = [].concat(
      document.querySelector(
        "#subjectDetailsPanel3 .detailRow.row-4.col-0.first-col .pairRight",
      ),
      document.querySelector(
        "#subjectDetailsPanel3 .pairRight.fieldspan_NORDSubjectUniqueID",
      ),
      document.querySelector(
        "#subjectDetailsPanel .detailRow.row-4.col-0.first-col .pairRight",
      ),
    );

    for (let i = 0; i < details_IDs.length; i++) {
      const element = details_IDs[i];
      if (element) {
        IDs_with_prefix.push(element);
      }
    }

    const main_table_IDs = [].concat(
      ...document.querySelectorAll(
        "#alertKeyMatchTable td.entityValueCell",
      ),
      ...document.querySelectorAll(
        "#alertKeyMatchTable td.wpValueCell",
      ),
    );

    const main_table_cell_names = [
      "ROW ID",
      "REGISTERED NUMBER",
      "SOCIAL SECURITY NUMBER",
      "NATIONAL TAX",
      "LEGAL ENTITY IDENTIFIER (LEI)",
      "ID",
    ];

    if (ID_main_top) {
      IDs_with_prefix.push(ID_main_top.firstElementChild);
      //   Wybieranie elementów zawierających ID
      for (let i = 0; i < main_table_IDs.length; i++) {
        const ID_element = main_table_IDs[i];
        if (!ID_element.querySelector(".copyID")) {
          // wyrzucanie pierwszego elementu (z prefixem) do osobnej tabeli
          const ID_element_name =
            ID_element.parentElement.firstElementChild.innerText;
          if (ID_element_name == "ROW ID" && i == 0) {
            IDs_with_prefix.push(ID_element);
          }

          // Dodawanie do elementów zawierających ID spana z klasą 'copyID'
          for (let j = 0; j < main_table_cell_names.length; j++) {
            const cell_name = main_table_cell_names[j];
            if (
              ID_element_name == cell_name &&
              i > 0 &&
              ID_element.innerText.length > 1 &&
              (!ID_element.innerText.includes("CAT") ||
                !ID_element.innerText.includes("null"))
            ) {
              ID_element.innerHTML =
                '<span class="copyID">' + ID_element.innerHTML + "</span>";
            }
          }
        }
      }
    }

    // dodawanie spana do elementów z prefixem
    for (let l = 0; l < IDs_with_prefix.length; l++) {
      const element = IDs_with_prefix[l];

      if (!element.querySelector(".copyID")) {
        let todo = true;
        // sprawdza czy jest główny prefix
        for (let m = 0; m < mainPrefixes.length; m++) {
          const main_prefix = mainPrefixes[m];
          for (let n = 0; n < apPrefixes.length; n++) {
            const ap_prefix = apPrefixes[n];

            if (
              element.innerText.lastIndexOf(ap_prefix) &&
              todo &&
              !isNaN(
                element.innerText[
                  element.innerText.lastIndexOf(ap_prefix) + ap_prefix.length
                ],
              ) &&
              element.innerText[
                element.innerText.lastIndexOf(ap_prefix) + ap_prefix.length
              ] != " "
            ) {
              // wrzucanie numeru w span, w zależności od prefixu
              if (element.innerText.includes("VIEW")) {
                let element_ID = element.innerText.slice(
                  element.innerText.lastIndexOf(ap_prefix) + ap_prefix.length,
                  element.innerText.lastIndexOf("VIEW"),
                );
                element.innerHTML = element.innerHTML.replace(
                  element_ID,
                  '<span class="copyID">' + element_ID + "</span>",
                );
              } else if (element.innerText.includes("UNIKA")) {
                let element_ID = element.innerText.slice(
                  element.innerText.lastIndexOf(ap_prefix) + ap_prefix.length,
                  element.innerText.lastIndexOf("UNIKA"),
                );
                element.innerHTML = element.innerHTML.replace(
                  element_ID,
                  '<span class="copyID">' + element_ID + "</span>",
                );
                let second_ID = element.innerText.slice(
                  element.innerText.lastIndexOf("UNIKA") + 5,
                );
                element.innerHTML = element.innerHTML.replace(
                  second_ID,
                  '<span class="copyID">' + second_ID + "</span>",
                );
              } else if (element.innerText.includes("FIBOS")) {
                let element_ID = element.innerText.slice(
                  element.innerText.lastIndexOf(ap_prefix) + ap_prefix.length,
                  element.innerText.lastIndexOf("FIBOS"),
                );
                element.innerHTML = element.innerHTML.replace(
                  element_ID,
                  '<span class="copyID">' + element_ID + "</span>",
                );
                let second_ID = element.innerText.slice(
                  element.innerText.lastIndexOf("FIBOS") + 5,
                );
                element.innerHTML = element.innerHTML.replace(
                  second_ID,
                  '<span class="copyID">' + second_ID + "</span>",
                );
              } else {
                let element_ID = element.innerText.slice(
                  element.innerText.lastIndexOf(ap_prefix) + ap_prefix.length,
                );
                element.innerHTML = element.innerHTML.replace(
                  element_ID,
                  '<span class="copyID">' + element_ID + "</span>",
                );
              }
              todo = false;
            } else if (
              element.innerText.includes(main_prefix) &&
              todo &&
              !isNaN(
                element.innerText[
                  element.innerText.lastIndexOf(main_prefix) +
                    main_prefix.length
                ],
              ) &&
              element.innerText[
                element.innerText.lastIndexOf(main_prefix) + main_prefix.length
              ] != " "
            ) {
              let element_ID = element.innerText.slice(
                element.innerText.lastIndexOf(main_prefix) + main_prefix.length,
              );
              element.innerHTML = element.innerHTML.replace(
                element_ID,
                '<span class="copyID">' + element_ID + "</span>",
              );

              todo = false;
            }
          }
        }
      }
    }

    // Stylowanie spanów i ustawianie kopiowania po kliknięciu
    let copy_spans = document.querySelectorAll(".copyID");

    for (let k = 0; k < copy_spans.length; k++) {
      const element = copy_spans[k];
      element.parentElement.style.padding = "5px";
      element.style.background = "#f3f8fb";
      element.style.margin = "3px";
      element.style.padding = "3px";
      element.style.borderRadius = "5px";
      element.style.boxShadow = "inset 0 0 15px #a3d0ef, 2px 2px 5px silver";
      element.style.border = "2px solid #8fc7ef";
      element.style.transition = ".5s";
      element.style.color = "#0075cc";
      element.style.fontWeight = "bold";
      element.onmouseover = () => {
        element.style.cursor = "pointer";
      };
      element.onclick = (e) => {
        e.stopImmediatePropagation();
        e.stopPropagation();
        element.style.fontSize = "10px";
        element.style.border = "2px solid #0d791c";
        element.style.boxShadow = "inset 0 0 15px #77da7c, 2px 2px 5px silver";
        element.style.color = "#1f7214";
        setTimeout(() => {
          element.style.fontSize = "12.5px";
          element.style.border = "2px solid #8fc7ef";
          element.style.boxShadow =
            "inset 0 0 15px #a3d0ef, 2px 2px 5px silver";
          element.style.color = "#0075cc";
        }, 400);
        let copied_text = element.innerText;
        navigator.clipboard.writeText(copied_text);
      };
    }
  }

  addCopyID();

  document.addEventListener("click", function (e) {
    setTimeout(() => {
      addCopyID();
    }, 500);
  });
})();

