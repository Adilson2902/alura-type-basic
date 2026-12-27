import { Negociacao } from "../models/negociacao.js";
import { Negociacoes } from "../models/negociacoes.js";

export class NegociacaoController{
    private inputData:HTMLInputElement;
    private inputQuantidade:HTMLInputElement;
    private inputValor:HTMLInputElement;
    private negociacoes = new Negociacoes();

    constructor(){
        this.inputData = document.querySelector('#data')
        this.inputQuantidade = document.querySelector('#quantidade')
        this.inputValor = document.querySelector('#valor')
    }

    adiciona(): void{
        
        const negociacao = this.crianegociacao();
        this.negociacoes.adiciona(negociacao);
        const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
        const linha = document.createElement('li');
        const data = negociacao.getData().toLocaleDateString('pt-BR');
        const qtd = negociacao.getQuantidade();
        linha.textContent = `${data} · ${qtd} × ${moeda.format(negociacao.getValor())} = ${moeda.format(negociacao.getVolume())}`;
        document.querySelector('#historico').appendChild(linha);
        const total = this.negociacoes.lista().reduce((soma, item) => soma + item.getVolume(), 0);
        document.querySelector('#total').textContent = 'Total da sessão · ' + moeda.format(total);
        document.querySelector('#mensagemView').textContent = 'Lançamento registrado. ' + linha.textContent;
        this.limparFormulario();
        
       
    }


    crianegociacao(): Negociacao{
        const date = new Date(this.inputData.value + 'T00:00:00');
      

       return  new Negociacao(date,Number(this.inputQuantidade.value),parseFloat(this.inputValor.value));
    }


    limparFormulario(): void{
        this.inputData.value = '';
        this.inputQuantidade.value = '1';
        this.inputValor.value = '';
        this.inputData.focus();
    }
}
