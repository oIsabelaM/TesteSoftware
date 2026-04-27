document.getElementById("enviar").addEventListener("click", validar);

function validar() {
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const idade = document.getElementById("idade").value;
  const msg = document.getElementById("mensagem");

  msg.style.color = "red";

  // validações
  if (!nome || !email || !idade) {
    msg.textContent = "Preencha todos os campos!";
    return;
  }

  if (nome.length < 3) {
    msg.textContent = "Nome muito curto!";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    msg.textContent = "Email inválido!";
    return;
  }

  if (idade < 0) {
    msg.textContent = "Idade inválida!";
    return;
  }

  if (idade < 18) {
    msg.textContent = "Você deve ter pelo menos 18 anos!";
    return;
  }

  // sucesso
  msg.style.color = "#4ade80";
  msg.textContent = "✅ Cadastro realizado com sucesso!";
}

//////////////////////////////
// Função + teste automatizado
//////////////////////////////

function multiplicar(a, b) {
  return a * b;
}

function testar() {
  console.assert(multiplicar(4, 2) === 8, "Falha no teste 1");
  console.assert(multiplicar(7, 3) === 21, "Falha no teste 2");
  console.assert(multiplicar(0, 5) === 0, "Falha no teste 3");

  console.log("✅ Todos os testes de multiplicação passaram!");
}

testar();