# Calculadora de Descontos Simples

# 📘 Tecnologias Utilizadas e Funcionamento do Sistema

Este sistema foi desenvolvido utilizando **HTML**, **CSS** e **JavaScript**, formando uma aplicação simples e funcional para calcular descontos em produtos. Abaixo, descrevemos como cada tecnologia foi aplicada e qual o papel de cada parte do código.

## HTML e CSS

Utilizados para a estruturação e estilização do sistema, com as seguintes funcionalidades:

- Importação de Fonte para utilização no Projeto;
- Utilização de container para agrupamento de elementos;
- Campos de Input para captura de informações;
- Inseridos id’s nas tags para a utilização no JavaScirpt;
- Criado uma seção para apresentar o resultado;
- Reaproveitamento de estilos utilizando a “,” para juntar classes e tags que recebem a mesma estilização;

## JavaScript

Utilizado para realizar os cálculos e validações das informações fornecidas pelo usuário, utilizado as seguintes funcionalidades:

- Utilizado Função para realização do cálculo;
- Utilizado o `parseFloat()`  para converte texto para número decimal e `document.getElementById()` para permitir acessar elementos do HTML;
- Utilizado `If` para realizar as validações de campos vazios e valores negativos;
- Utilizado o `textContent`  para preencher o valor na tag `<span>` do HTML e o `toFixed(2)` para garantir duas casas decimais, pois estamos trabalhando com dinheiro(R$);

## Instruções de Uso — Calculadora de Descontos

## 1. Interface rápida

- **Preço original do produto** — campo numérico para inserir o valor atual do produto.
- **Percentual de desconto** — campo numérico para inserir o desconto em porcentagem (ex.: 10).
- **Botão “Calcular Desconto”** — executa o cálculo e mostra o resultado abaixo.
- **Área de resultado** — exibirá:
    - `Valor do Desconto` (R$)
    - `Valor com desconto` (R$)

---

## 2. Como usar (passo a passo)

1. No campo **Preço original do produto**, digite o preço antes do desconto.
    - Exemplos: `199.99`, `50`, `1000`
2. No campo **Percentual de desconto**, digite apenas o número do percentual (sem o símbolo `%`).
    - Exemplos: `10` para 10%, `25` para 25%
3. Clique no botão **Calcular Desconto**.
4. Veja os resultados atualizados na área abaixo:
    - **Valor do Desconto:** mostra quanto em reais está sendo reduzido.
    - **Valor com desconto:** mostra o preço final depois do desconto.

---

## 3. Regras e validações aplicadas automaticamente

- Ambos os campos **são obrigatórios**. Se faltar algum, aparecerá um alerta pedindo o preenchimento.
- **Não são aceitos valores negativos**. Se inserir valor negativo, a aplicação mostrará um alerta.
- O cálculo usa `parseFloat()` e `toFixed(2)` — ou seja, aceita decimais e exibe o resultado com **duas casas decimais**.

---

## 4. Exemplos práticos

- Preço `200`, desconto `15` →
    - Valor do Desconto: `R$ 30,00`
    - Valor com desconto: `R$ 170,00`
- Preço `99.90`, desconto `10` →
    - Valor do Desconto: `R$ 9,99`
    - Valor com desconto: `R$ 89,91`

---

## 5. Boas práticas de entrada

- Sempre use o **ponto** como separador decimal (ex.: `99.90`) ou deixe o navegador tratar; a função `parseFloat()` faz a conversão.
- Não inclua o símbolo `R$` ou `%` nos campos de input — apenas números.
- Para valores grandes, digite sem formatação (ex.: `1500`).

### Faça um bom proveito do sistema e fique a vontade para contribuir!!!