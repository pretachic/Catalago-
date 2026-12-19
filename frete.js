/* Calcular frete pelo CEP — Preta Chic
   Orlândia: entrega grátis a partir de R$50.
   Outras cidades: Correios (PAC/SEDEX), valor estimado pela tabela FRT, pago pela cliente.
   Para mudar valores, edite só a tabela FRT abaixo: [PAC, SEDEX, prazo PAC, prazo SEDEX] em R$ / dias úteis. */
(function(){
var FRT={/* preencher com os valores da Mariana, ex.: SP:[25,35,'3 a 5','1 a 2'] */};
var REG={SP:'SP',RJ:'SE',MG:'SE',ES:'SE',PR:'S',SC:'S',RS:'S',GO:'CO',DF:'CO',MT:'CO',MS:'CO',BA:'NE',SE:'NE',AL:'NE',PE:'NE',PB:'NE',RN:'NE',CE:'NE',PI:'NE',MA:'NE',PA:'N',AP:'N',AM:'N',RR:'N',RO:'N',AC:'N',TO:'N'};
var LOJA='5516993597667';
function brl(v){return 'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild}
var css='#frm{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:none;align-items:center;justify-content:center;padding:16px}#frm .fb{background:#fff;border-radius:18px;max-width:420px;width:100%;padding:20px;font:16px/1.4 system-ui,sans-serif;color:#1d1a1c;box-shadow:0 10px 40px rgba(0,0,0,.3)}#frm h3{margin:0 0 10px;font-size:20px}#frm input{width:100%;box-sizing:border-box;font-size:20px;padding:12px;border:2px solid #1d1a1c;border-radius:12px;letter-spacing:1px}#frm .fr{display:flex;gap:8px;margin-top:12px}#frm button{flex:1;font:inherit;font-weight:700;padding:12px;border-radius:12px;border:0;cursor:pointer}#frm .fok{background:#1d1a1c;color:#fff}#frm .fx{background:#eee;color:#1d1a1c}#frm .fres{margin-top:14px;font-size:16px}#frm .fres b{font-size:18px}#frm .fwa{display:block;margin-top:12px;text-align:center;background:#25d366;color:#fff;text-decoration:none;font-weight:700;padding:12px;border-radius:12px}#frm small{color:#666}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var m=el('<div id="frm" role="dialog" aria-modal="true" aria-label="Calcular frete"><div class="fb"><h3>🚚 Calcular o frete</h3><label for="frc">Digite o seu CEP:</label><input id="frc" inputmode="numeric" autocomplete="postal-code" placeholder="00000-000" maxlength="9"><div class="fr"><button type="button" class="fx" id="frx">Fechar</button><button type="button" class="fok" id="frok">Calcular</button></div><div class="fres" id="frr"></div></div></div>');
document.body.appendChild(m);
var inp=m.querySelector('#frc'),res=m.querySelector('#frr');
inp.addEventListener('input',function(){var v=inp.value.replace(/\D/g,'').slice(0,8);inp.value=v.length>5?v.slice(0,5)+'-'+v.slice(5):v});
inp.addEventListener('keydown',function(e){if(e.key==='Enter')calc()});
m.querySelector('#frx').onclick=function(){m.style.display='none'};
m.addEventListener('click',function(e){if(e.target===m)m.style.display='none'});
m.querySelector('#frok').onclick=calc;
function wa(txt){return '<a class="fwa" target="_blank" rel="noopener" href="https://wa.me/'+LOJA+'?text='+encodeURIComponent(txt)+'">💬 Falar com a loja no WhatsApp</a>'}
function calc(){
  var cep=inp.value.replace(/\D/g,'');
  if(cep.length!==8){res.innerHTML='Digite os 8 números do CEP.';return}
  res.innerHTML='Procurando o seu CEP…';
  fetch('https://viacep.com.br/ws/'+cep+'/json/').then(function(r){return r.json()}).then(function(d){
    if(!d||d.erro){res.innerHTML='Não encontramos esse CEP. Confira os números e tente de novo.';return}
    var cid=d.localidade+' – '+d.uf,txt='Olá! Quero saber o frete para o CEP '+inp.value+' ('+cid+').';
    var norm=(d.localidade||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    if(norm==='orlandia'&&d.uf==='SP'){
      res.innerHTML='📍 <b>'+cid+'</b><br>🎁 <b>Entrega GRÁTIS</b> em Orlândia para compras a partir de R$ 50,00.<br><small>Entregas às 11h e às 16h30. Abaixo de R$ 50, combine com a loja.</small>'+wa(txt);return}
    var t=FRT[d.uf]||FRT[REG[d.uf]];
    if(t){res.innerHTML='📍 <b>'+cid+'</b><br>📦 PAC: <b>'+brl(t[0])+'</b>'+(t[2]?' <small>('+t[2]+' dias úteis)</small>':'')+'<br>⚡ SEDEX: <b>'+brl(t[1])+'</b>'+(t[3]?' <small>('+t[3]+' dias úteis)</small>':'')+'<br><small>Valor estimado pelos Correios. A vendedora confirma o valor exato ao fechar o pedido. Pedidos fechados até 12h saem no mesmo dia.</small>'+wa(txt)}
    else res.innerHTML='📍 <b>'+cid+'</b><br>📦 Enviamos para todo o Brasil pelos Correios (PAC ou SEDEX). O frete é pago pela cliente.<br><small>Toque abaixo e a loja te passa o valor exato na hora.</small>'+wa(txt);
  }).catch(function(){res.innerHTML='Não conseguimos consultar o CEP agora.'+wa('Olá! Quero saber o frete para o CEP '+inp.value+'.')});
}
window.abrirFrete=function(){m.style.display='flex';res.innerHTML='';setTimeout(function(){inp.focus()},50)};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-frete]');if(b){e.preventDefault();window.abrirFrete()}});
})();
