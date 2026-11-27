const $ = id => document.getElementById(id);
let tamanho=100;
$('tema').onclick=()=>document.body.classList.toggle('dark');
$('mais').onclick=()=>{tamanho=Math.min(200,tamanho+10);document.documentElement.style.fontSize=tamanho+'%'};
$('menos').onclick=()=>{tamanho=Math.max(100,tamanho-10);document.documentElement.style.fontSize=tamanho+'%'};
if($('calc')){
const areas=['Linguagens','Humanas','Natureza','Matemática','Redação'];
areas.forEach((area,i)=>{$('campos').insertAdjacentHTML('beforeend',`<div class="campo"><h3>${area}</h3><label for="n${i}">Nota</label><input id="n${i}" type="number" min="0" max="1000" step="any" required><label for="p${i}">Peso</label><input id="p${i}" type="number" min="0" step="any" value="1" required></div>`)});
$('calc').onsubmit=e=>{e.preventDefault();let soma=0,pesos=0;areas.forEach((a,i)=>{let p=Number($('p'+i).value);soma+=Number($('n'+i).value)*p;pesos+=p});$('resultado').textContent=pesos>0?'Sua média: '+(soma/pesos).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}):'Informe pelo menos um peso maior que zero.'};
$('calc').onreset=()=>{$('resultado').textContent=''};
$('busca').oninput=()=>{let total=0;document.querySelectorAll('#lista article').forEach(a=>{a.hidden=!a.textContent.toLowerCase().includes($('busca').value.toLowerCase());if(!a.hidden)total++});$('buscaStatus').textContent=total+' instituição(ões) encontrada(s).'};
const slides=[['estudo.svg','Organize seus estudos'],['meta.svg','Defina suas metas'],['universidade.svg','Explore universidades']];let atual=0;function mostrar(){ $('slide').src=slides[atual][0];$('slide').alt='Ilustração: '+slides[atual][1];$('legenda').textContent=slides[atual][1]};$('proximo').onclick=()=>{atual=(atual+1)%slides.length;mostrar()};$('anterior').onclick=()=>{atual=(atual+slides.length-1)%slides.length;mostrar()};
$('contatoForm').onsubmit=e=>{e.preventDefault();$('retorno').textContent='Simulação concluída. Nenhuma mensagem foi enviada.'};
}
if($('login'))$('login').onsubmit=e=>{e.preventDefault();$('retorno').textContent='Login demonstrativo concluído. Nenhum dado foi armazenado.';e.target.reset()};
