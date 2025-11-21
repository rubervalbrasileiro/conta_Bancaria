import { ContaBancaria } from "./conta_Bancaria"


const minhaConta = new ContaBancaria("75695-4", "Ruberval B Costa", 750, true );

minhaConta.exibirDetalhes();

minhaConta.getSaldo();

minhaConta.depositarValor(150);

minhaConta.getSaldo();

minhaConta.sacar(50);

console.log("\n");

try {
  // 1. Criar duas contas
  const conta1 = new ContaBancaria("0001", "João Silva\n", 0, true);
  const conta2 = new ContaBancaria("0002", "Maria Souza\n", 0, true);

  console.log("🏦📌 Contas criadas com sucesso\n");

  // 2. Depositar valores
  conta1.depositarValor(500);
  conta2.depositarValor(300);

  // 3. Sacar dinheiro
  conta1.sacar(100);
  
  // Teste de erro: tentar sacar mais do que o saldo
  try {
    conta1.sacar(1000);
  } catch (erro: any) {
    console.error("❌ Erro ao sacar:\n", erro.message);
  }

  // 4. Transferência entre contas
  conta1.transferir(200, conta2);
  conta2.transferir(100, conta1);

  // 5. Mostrar saldos finais
  console.log("📊 Saldo final das contas:\n");
  console.log(`Conta 1 (${conta1.getTitular()}): R$${conta1.getSaldo()}\n`);
  console.log(`Conta 2 (${conta2.getTitular()}): R$${conta2.getSaldo()} \n`);
  
} catch (error: any) {
  // 6. Tratamento de erros
  console.error("❌ Erro inesperado:\n", error.message);
}