import { Component, OnInit } from '@angular/core';
import { Pensamento } from '../pensamento';
import { PensamentoService } from '../pensamento.service';

@Component({
    selector: 'app-listar-pensamento',
    templateUrl: './listar-pensamento.component.html',
    styleUrls: ['./listar-pensamento.component.css']
})
export class ListarPensamentoComponent implements OnInit {

    listaPensamentos: Pensamento[] = [
        {
            id: 0,
            conteudo: 'Passo informações para o componente filho',
            autoria: 'Componente pai',
            modelo: 'modelo3'
        },
        {
            id: 1,
            conteudo: 'Minha propriedade é decorada com @Input()',
            autoria: 'Componente filho',
            modelo: 'modelo2'
        },
        {
            id: 3,
            conteudo: 'Lorem ipsum dolor sit amet. Quo alias unde et repellendus internos qui cumque ullam cum incidunt debitis qui vero maxime. Ut molestias explicabo ut minima voluptas et optio quis eos molestias magni est soluta libero eos quidem accusantium ab nulla enim. Quo accusantium labore sed libero temporibus ex laborum animi ut Quis fuga quo autem amet et minima iure aut dolorem nostrum. Qui itaque nemo ut veritatis quisquam vel molestias repellat. ',
            autoria: 'Lorem ipsum',
            modelo: 'modelo1'
        }
    ];

    constructor(private service: PensamentoService) { }

    ngOnInit(): void {
        this.service.listar().subscribe((listaPensamentos) => {
            this.listaPensamentos = listaPensamentos;
        });
    }

}
