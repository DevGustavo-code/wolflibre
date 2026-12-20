*** Settings ***
Library    SeleniumLibrary

*** Variables ***
${BASE_URL}    http://localhost:4173
${BROWSER}     headlesschrome

*** Keywords ***
Open WolfLibre
    Open Browser    ${BASE_URL}    ${BROWSER}
    Set Selenium Timeout    10 seconds

Close Test Browser
    Close All Browsers
