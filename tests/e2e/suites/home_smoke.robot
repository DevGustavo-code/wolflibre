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

Login Shows Safe Unavailable State
    Open WolfLibre
    Go To    ${BASE_URL}/login
    Wait Until Page Contains    Entrar no WolfLibre
    Page Should Contain    Login indisponível nesta instalação.
    Element Should Be Disabled    xpath=//button[contains(., "Continuar com Google")]

Protected Profile Fails Closed Without Configuration
    Open WolfLibre
    Go To    ${BASE_URL}/profile
    Wait Until Page Contains    Autenticação indisponível

Public Legal Routes Are Available
    Open WolfLibre
    Go To    ${BASE_URL}/terms
    Wait Until Page Contains    Termos de uso
    Page Should Contain    nenhum aceite é registrado
    Go To    ${BASE_URL}/privacy
    Wait Until Page Contains    Privacidade
