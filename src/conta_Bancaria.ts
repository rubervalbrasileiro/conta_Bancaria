// CONTA BANCÁRIA

export class ContaBancaria {
  private numeroConta: string;
  private titular: string;
  private saldo: number;
  private ativa: boolean;

/**
     * Construtor da classe para inicializar uma nova conta.
     * @param numeroConta O número único da conta.
     * @param nomeTitular O nome do titular da conta.
     * @param saldoInicial O saldo inicial da conta (opcional, padrão para 0).
     */

  constructor(numeroConta: string, titular: string, saldoInicial: number = 0, ativa: boolean){
    this.numeroConta = numeroConta;
    this.titular = titular;
    this.saldo = saldoInicial;
    this.ativa = ativa;

  }
  
  /**
   * Método público para depositar dinheiro na conta.
   * @param valor O valor a ser depositado.
  */
 
 public depositarValor(valor: number): void {
   if(valor > 0){
     this.saldo += valor;
     console.log(`Déposito de R$ ${valor.toFixed(2)} realizado. Novo saldo: R$ ${this.saldo.toFixed(2)}`);
    }else{
      console.log("Valor de déposito inválido!\n");
    }
  }

  /**
     * Método público para sacar dinheiro da conta.
     * @param valor O valor a ser sacado.
     */

  public sacar(valor: number): void{
    if(valor > 0 && valor <= this.saldo) {
      this.saldo -= valor;
      console.log(`Saque de R$ ${valor.toFixed(2)} realizado. Novo saldo R$ ${this.saldo.toFixed(2)}`);
    }else if(valor > this.saldo){
      console.log("Saldo insuficiente para o saque! \n");
    }else{
      console.log("Valor de saque Inválido! \n");
    }
  }

   /**
     * Método público para consultar o saldo atual.
     * @returns O saldo atual da conta.
     *
     */

  public getTitular(): string{
    return this.titular;
  }

   public getSaldo(): number{
    return this.saldo;
   }

   /**
     * Método público para exibir detalhes da conta.
     */

   public exibirDetalhes(): void {
    console.log(`Conta: ${this.numeroConta}, Titular: ${this.titular}, Saldo R$  ${this.saldo.toFixed(2)} `);
   }


   public transferir(valor: number, contaDestino: ContaBancaria): void {
    // 1. Verifica se o valor é válido e se há saldo suficiente para sacar
    if (valor <= 0) {
        console.log("Transferência inválida: o valor deve ser maior que zero.\n");
        return;
    }
    
    if (valor > this.saldo) {
        console.log("Transferência inválida: Saldo insuficiente. \n");
        return;
    }

    // 2. Saca da conta de origem (chama o próprio método sacar)
    this.sacar(valor);
    
    // 3. Deposita na conta de destino (chama o método depositarValor da outra conta)
    contaDestino.depositarValor(valor);
    
    console.log(`✅ Transferência de R$ ${valor.toFixed(2)} da conta ${this.titular} para ${contaDestino.titular} realizada com sucesso.`);
}

}