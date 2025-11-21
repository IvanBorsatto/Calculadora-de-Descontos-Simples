function calcular () {
    let preco = parseFloat(document.getElementById('preco').value);
    let desconto = parseFloat(document.getElementById('desconto').value);
    
    if (isNaN(preco) || isNaN(desconto)) {
        alert("Preencha os dois campos para efetuar o cálculo!");
        return;
    }

    if ((preco) < 0 || (desconto < 0)) {
        alert("Valores informados não podem ser menor que 0");
        return;
    }

    let valorDesconto = (preco * desconto) / 100;
    let  valorTotal = preco - valorDesconto;

    document.getElementById("valorDesconto").textContent = "R$" + valorDesconto.toFixed(2);
    document.getElementById("finalDesconto").textContent = "R$" + valorTotal.toFixed(2);
    

}