
// Função auxiliar para buscar elementos pelo ID

const $ = id => document.getElementById(id);


// Modo claro e escuro

$('tema').onclick = () => {
    document.body.classList.toggle('dark');
};


// Acessibilidade: tamanho da fonte

let tamanho = 100;

$('mais').onclick = () => {
    tamanho = Math.min(200, tamanho + 10);
    document.documentElement.style.fontSize = tamanho + '%';
};

$('menos').onclick = () => {
    tamanho = Math.max(100, tamanho - 10);
    document.documentElement.style.fontSize = tamanho + '%';
};


// Funcionalidades da página principal

if ($('calc')) {

    // Áreas de conhecimento do ENEM

    const areas = [
        'Linguagens',
        'Humanas',
        'Natureza',
        'Matemática',
        'Redação'
    ];


    // Criação dos campos de notas e pesos

    areas.forEach((area, i) => {

        $('campos').insertAdjacentHTML('beforeend', `
            <div class="campo">

                <h3>${area}</h3>

                <label for="n${i}">Nota</label>

                <input id="n${i}" type="number"
                    min="0" max="1000" step="any" required>

                <label for="p${i}">Peso</label>

                <input id="p${i}" type="number"
                    min="0" step="any" value="1" required>

            </div>
        `);

    });


    // Cálculo da média ponderada

    $('calc').onsubmit = e => {

        e.preventDefault();

        let soma = 0;
        let pesos = 0;

        areas.forEach((a, i) => {

            let p = Number($('p' + i).value);

            soma += Number($('n' + i).value) * p;

            pesos += p;

        });

        $('resultado').textContent = pesos > 0

            ? 'Sua média: ' + (soma / pesos).toLocaleString('pt-BR', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            })

            : 'Informe pelo menos um peso maior que zero.';

    };


    // Limpar o resultado da calculadora

    $('calc').onreset = () => {
        $('resultado').textContent = '';
    };


    // Pesquisa de universidades

    $('busca').oninput = () => {

        let total = 0;

        document.querySelectorAll('#lista article').forEach(a => {

            a.hidden = !a.textContent.toLowerCase()
                .includes($('busca').value.toLowerCase());

            if (!a.hidden) {
                total++;
            }

        });

        $('buscaStatus').textContent =
            total + ' instituição(ões) encontrada(s).';

    };


    // Imagens e legendas do carrossel

    const slides = [
        ['estudo.svg', 'Organize seus estudos'],
        ['meta.svg', 'Defina suas metas'],
        ['universidade.svg', 'Explore universidades']
    ];

    let atual = 0;


    // Função para atualizar a imagem do carrossel

    function mostrar() {

        $('slide').src = slides[atual][0];

        $('slide').alt = 'Ilustração: ' + slides[atual][1];

        $('legenda').textContent = slides[atual][1];

    }


    // Botão de próxima imagem

    $('proximo').onclick = () => {

        atual = (atual + 1) % slides.length;

        mostrar();

    };


    // Botão de imagem anterior

    $('anterior').onclick = () => {

        atual = (atual + slides.length - 1) % slides.length;

        mostrar();

    };


    // Formulário de contato demonstrativo

    $('contatoForm').onsubmit = e => {

        e.preventDefault();

        $('retorno').textContent =
            'Simulação concluída. Nenhuma mensagem foi enviada.';

    };

}


// Formulário de login demonstrativo

if ($('login')) {

    $('login').onsubmit = e => {

        e.preventDefault();

        $('retorno').textContent =
            'Login demonstrativo concluído. Nenhum dado foi armazenado.';

        e.target.reset();

    };

}
