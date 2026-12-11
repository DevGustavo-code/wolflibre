*** Settings ***
Documentation    Verifica a identificação básica da aplicação local.
Resource         ../resources/browser.resource
Test Teardown    Close Test Browser

*** Test Cases ***
WolfLibre Home Is Available
    Open WolfLibre
    Title Should Be    WolfLibre
    Page Should Contain    Conhecimento livre. Código aberto.
    Page Should Contain    AGPL-3.0
