function calcular() {
  const investimento = parseFloat(document.getElementById("investimento").value);
  const cpc = parseFloat(document.getElementById("cpc").value);
  const conversao = parseFloat(document.getElementById("conversao").value) / 100;
  const preco = parseFloat(document.getElementById("preco").value);

  if (!investimento || !cpc || !conversao || !preco) {
    alert("Preencha todos os campos!");
    return;
  }

  const cliques = investimento / cpc;
  const vendas = cliques * conversao;
  const receita = vendas * preco;
  const lucro = receita - investimento;

  document.getElementById("cliques").innerText = cliques.toFixed(0);
  document.getElementById("vendas").innerText = vendas.toFixed(0);
  document.getElementById("receita").innerText = receita.toFixed(2);
  document.getElementById("lucro").innerText = lucro.toFixed(2);

  document.querySelector(".resultado").style.display = "block";

  const lucroEl = document.getElementById("lucro");
  const status = document.getElementById("status");

  if (lucro >= 0) {
    lucroEl.style.color = "#22c55e";
    status.innerText = "Campanha lucrativa ";
  } else {
    lucroEl.style.color = "#ef4444";
    status.innerText = "Campanha no prejuízo ";
  }

  const ideal = parseFloat(document.getElementById("ideal").value) / 100;

if (ideal) {
  const vendasIdeais = cliques * ideal;
  const receitaIdeal = vendasIdeais * preco;

  console.log("Receita ideal:", receitaIdeal);
}
}

function resetar() {
  document.getElementById("investimento").value = "";
  document.getElementById("cpc").value = "";
  document.getElementById("conversao").value = "";
  document.getElementById("preco").value = "";

  // limpa resultados
  document.getElementById("cliques").innerText = "";
  document.getElementById("vendas").innerText = "";
  document.getElementById("receita").innerText = "";
  document.getElementById("lucro").innerText = "";

  document.getElementById("status").innerText = "";

  // esconde resultado de novo
  document.querySelector(".resultado").style.display = "none";
}