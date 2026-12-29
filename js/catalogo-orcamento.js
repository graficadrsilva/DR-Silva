(function(){
    const $=id=>document.getElementById('c-'+id), box=document.getElementById('calc'), list=$('items');
    const COM_ILHOS=['Lonas','Banners','Faixas'];
    const brl=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
    const logoImg=new Image();
    logoImg.src=window.LOGO_DR_SILVA;
    const logoPng=()=>{const c=document.createElement('canvas');c.width=1200;c.height=311;c.getContext('2d').drawImage(logoImg,0,0,1200,311);return c.toDataURL('image/png');};
    let msg='', numero='', itensPdf=[], totalPdf=0, vistaPdf='';
    // [formato, preto e branco, colorido]; null = só colorido
    const IMP=[['A4',1,2],['A3',4,14],['A2',null,15],['A1',null,19],['A0',null,20]];
    const BANNERS={'40x60':22,'50x70':32,'60x80':44,'70x90':57,'80x100':72,'90x110':90,'90x120':97,'90x130':106,'90x140':114,'90x150':122,'90x160':130};
    const TABELAS={Banners:BANNERS, Quadros:{'40x60':50,'50x70':80,'60x80':110.5,'70x90':126,'80x100':160,'90x110':198,'90x120':216}};
    const tamanhos=()=>`<label class="t-box">Tamanho<select class="t"></select></label>`;
    const WIND=[['Completo',290],['Básico (só o tecido em plástico)',180]];
    // PP a G usam o preço padrão; GG e XG usam o preço "GG em diante"
    const TAMANHOS=['PP','P','M','G','GG','XG'];
    const faixas=()=>`<div class="tier"><label>Tecido / modelo<select class="tt"></select></label><img class="pix-foto tier-foto" alt="" hidden><p class="tam-titulo">Quantidade por tamanho</p>${TAMANHOS.map(t=>`<div class="tam" data-t="${t}"><div class="tam-linha"><b>${t}</b><small></small><button type="button" data-passo="-1" aria-label="Diminuir ${t}">−</button><input class="tam-q" type="number" inputmode="numeric" min="0" step="1" value="0" aria-label="Quantidade ${t}"><button type="button" data-passo="1" aria-label="Aumentar ${t}">+</button></div><input class="tam-obs" type="text" placeholder="Nomes ou observação (${t})" aria-label="Nomes ou observação ${t}" hidden></div>`).join('')}<label>Observação geral<textarea class="obs" rows="2" placeholder="Cores, arte, numeração, prazo..."></textarea></label><p class="th"></p></div>`;
    const CORES=[['preto','#111111'],['vermelho','#dc2626'],['azul','#1d4ed8'],['verde','#16a34a'],['laranja','#f97316']];
    let grupoCor=0;
    const cores=()=>{const g='tinta'+(++grupoCor);return `<div class="cores" role="radiogroup" aria-label="Cor da impressão"><span>Cor da impressão: <b class="cor-nome">preto</b></span><div>${CORES.map(([n,h],i)=>`<label title="${n}"><input class="tinta" type="radio" name="${g}" value="${n}" aria-label="${n}"${i?'':' checked'}><i style="background:${h}"></i></label>`).join('')}</div></div>`;};
    const modelo=()=>`<div class="md"><label>Modelo<select class="mo"></select></label><p class="mn"></p><img class="pix-foto md-foto" alt="" hidden><div class="bl-box"><label class="chk"><input class="carb" type="checkbox"> Carbonado</label><label class="chk"><input class="num" type="checkbox"> Numerado</label><label class="chk"><input class="colorido" type="checkbox"> Colorido</label>${cores()}</div><label><span class="ml">Quantidade</span><input class="mq" type="number" inputmode="numeric" min="1" step="1" value="1"></label></div>`;
    const MODELOS={"Carimbos": [["4910, 2,4x0,9 cm", 52.5], ["4911, 3,7x1,3 cm", 66.5], ["4912, 4,5x1,7 cm", 78.5], ["4913, 5,6x2,2 cm", 87.5], ["4915, 7x2,2 cm", 126], ["3911, 3,7x1,3 cm", 45], ["4810, datador automático", 73], ["9515 (bolso), 3,7x1,3 cm", 70.5], ["3927, 6x4 cm", 100], ["4923, 3x3 cm", 120], ["4927, 6x4 cm", 130], ["4750, datador automático", 150], ["4724, datador automático", 160], ["Manual, datador", 35]], "Cavaletes": [["40x60 cm, 2 estruturas", 151], ["50x70 cm, 2 estruturas", 202], ["60x80 cm, 2 estruturas", 259], ["70x90 cm, 2 estruturas", 324], ["80x100 cm, 2 estruturas", 396], ["90x110 cm, 2 estruturas", 475]], "Canecas": [["Simples", 35], ["Colorida", 40], ["Alça coração", 45], ["Espelhada", 40], ["Glitter", 40], ["Mágica", 55], ["Com colher", 48]], "Crachás": [["Completo Simples", 26, "só frente, capa transparente, fio sem personalização"], ["Completo Personalizado", 34, "só frente, capa transparente, fio personalizado, mínimo de 5", 5], ["Completo Simples F/V", 31, "frente e verso, capa transparente, fio sem personalização"], ["Completo Personalizado F/V", 38, "frente e verso, capa transparente, fio personalizado, mínimo de 5", 5], ["Porta-crachá + Crachá", 25, "só frente, com porta-crachá"], ["Crachá e fio", 22, "só frente, fio sem personalização"]], "Blocos": [["F32 10x15 cm, 05 un.", 120], ["F32 10x15 cm, 10 un.", 200], ["F32 10x15 cm, 20 un.", 320], ["F32 10x15 cm, 30 un.", 420], ["F32 10x15 cm, 50 un.", 550], ["F32 10x15 cm, 100 un.", 800], ["F16 15x21 cm, 05 un.", 140], ["F16 15x21 cm, 10 un.", 220], ["F16 15x21 cm, 20 un.", 340], ["F16 15x21 cm, 30 un.", 450], ["F16 15x21 cm, 50 un.", 600], ["F16 15x21 cm, 100 un.", 900], ["F08 29x21 cm, 05 un.", 220], ["F08 29x21 cm, 10 un.", 360], ["F08 29x21 cm, 20 un.", 620], ["F08 29x21 cm, 30 un.", 780], ["F08 29x21 cm, 50 un.", 1100]]};
    MODELOS['Wind banner']=WIND;
    MODELOS['Plaquinhas Pix']=[['Acrílico',80],['PVC',25]];
    MODELOS['Almofadas personalizadas']=[['35x35 cm',40],['40x40 cm',45]];
    // Para trocar as fotos, substitua os arquivos em imagens/pix/ e imagens/almofada/
    const FOTOS={'Plaquinhas Pix':['imagens/pix/acrilico.png','imagens/pix/pvc.png'],'Almofadas personalizadas':['imagens/almofada/almofada-35x35.png','imagens/almofada/almofada-40x40.png']};
    MODELOS['Cartões de visita']=[["Simples, 100 un., frente e verso", 50], ["Simples, 100 un., só frente", 40], ["Envernizado, 1.000 un., frente e verso", 225], ["Envernizado, 1.000 un., só frente", 205], ["Verniz localizado, 1.000 un., frente e verso", 250], ["Verniz localizado, 1.000 un., só frente", 215], ["Verniz localizado, 2 cantos arredondados, 1.000 un., frente e verso", 290], ["Verniz localizado, 2 cantos arredondados, 1.000 un., só frente", 220], ["Verniz localizado, 4 cantos arredondados, 1.000 un., frente e verso", 295], ["Verniz localizado, 4 cantos arredondados, 1.000 un., só frente", 275]];
    const TIERS={"Uniformes esportivos": [["Helanquinha", [77], [68]], ["Micro Dry", [84], [73]], ["Manchester", [85], [75]], ["Dry Fit", [83], [73]], ["Max 3D", [88], [77]]], "Camisas — Estampa total": [["Tecido PV", [33, 39], [31, 36]], ["PP c/ Elastano", [43, 46], [39, 44]], ["Helanquinha", [40, 42], [38, 40]], ["Micro Dry", [47, 51], [45, 49]], ["Suplex", [62, 67], [58, 61]], ["Manchester", [47, 51], [45, 49]], ["Dry Tec", [47, 51], [45, 49]]], "Camisas — Estampa total gola polo": [["Tecido PV", [39, 44], [37, 41]], ["PP c/ Elastano", [50, 57], [48, 55]], ["Lacoste", [64, 69], [62, 67]]], "Camisas sociais": [["Gola polo, 1 bordado no peito: Tecido PV", [47, 50], [45, 48]], ["Gola polo, 1 bordado no peito: Lacoste", [68, 75], [63, 74]], ["Camisa social, manga curta", [100], [100], 1], ["Camisa social, manga longa", [130], [130], 1]]};
    const tabela=()=>`<table class="imp"><tr><th>Formato</th><th>Cor e valor unitário</th><th>Quantidade</th></tr>${IMP.map(([f,pb,cor])=>`<tr><td>${f}</td><td>${pb===null?'Colorido: '+brl(cor):`<label><input class="cor" type="checkbox"> Colorido</label><small>P&amp;B ${brl(pb)} | Cor ${brl(cor)}</small>`}</td><td><input class="n" type="number" inputmode="numeric" min="0" step="1" value="0" aria-label="Quantidade ${f}"></td></tr>`).join('')}</table>`;
    const campo=(c,t,s,v)=>`<label>${t}<input class="${c}" type="number" inputmode="decimal" min="1" step="${s}" value="${v}"></label>`;
    function addItem(produto,fixo){
        const el=document.createElement('div');
        el.className='c-item';
        const lupa='<button type="button" class="lupa" aria-label="Pesquisar produto" aria-expanded="false" title="Pesquisar produto"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg></button>';
        const escolha=fixo?`<div class="c-prod"><span class="c-titulo">${produto}</span>${lupa}</div>`
            :`<div class="c-prod"><select class="p" aria-label="Produto">${Object.keys(PRECOS).map(n=>`<option${n===produto?' selected':''}>${n}</option>`).join('')}</select>${lupa}</div><button type="button" class="c-del">Remover</button>`;
        el.dataset.produto=produto;
        el.innerHTML=`<div class="c-head">${escolha}</div>
            <div class="pesq" hidden><input class="pesq-txt" type="search" placeholder="Digite parte do nome..." aria-label="Pesquisar produto ou modelo" autocomplete="off"><div class="pesq-lista"></div></div>
            <div class="m2"><label class="pl-box">Tipo de serviço<select class="pl"><option value="completa">Placa completa</option><option value="lona">Lona colocada</option><option value="somente">Somente a lona</option></select></label>${tamanhos()}<img class="pix-foto m2-foto" alt="" hidden><div class="c-grid">${campo('w','Largura (cm)','0.1',100)}${campo('h','Altura (cm)','0.1',100)}${campo('q','Quantidade','1',1)}</div>
            <label class="i-box"><input class="i" type="checkbox"> Ilhós (+ R$ 15,00 por unidade)</label>
            <label class="v-box"><input class="v" type="checkbox"> Verniz</label>
            <label class="p-box"><input class="pf" type="checkbox"> Perfurado</label></div>
            <img class="pix-foto imp-foto" alt="" hidden>
            ${tabela()}${modelo()}${faixas()}
            <span class="c-sub"></span>`;
        list.append(el);
        return el;
    }
    function calc(){
        let total=0, valido=true, pendente=false, desconto=0;
        const linhas=[...list.children].map((el,n)=>{
            const q$=c=>el.querySelector('.'+c);
            const p=q$('p')?q$('p').value:el.dataset.produto;
            const imp=p==='Impressões';
            const lm=MODELOS[p];
            q$('m2').hidden=imp||!!lm||!!TIERS[p];
            const tr=TIERS[p];
            q$('tier').hidden=!tr;
            q$('md').hidden=!lm;
            q$('imp').toggleAttribute('hidden',!imp);
            if(imp)mostrarFoto(q$('imp-foto'),p);else q$('imp-foto').hidden=true;
            if(imp){
                let soma=0, ok=true;
                const itens=[];
                el.querySelectorAll('.imp tr').forEach((tr,i)=>{
                    if(!i)return;
                    const [fmt,pb,cor]=IMP[i-1], q=+tr.querySelector('.n').value;
                    if(!(q>=0&&Number.isInteger(q)))ok=false;
                    if(!(q>0))return;
                    const colorido=pb===null||tr.querySelector('.cor').checked, v=q*(colorido?cor:pb);
                    soma+=v;
                    itens.push(`${fmt} ${colorido?'colorido':'preto e branco'}, quantidade ${q} = ${brl(v)}`);
                });
                if(!ok||!itens.length){valido=false;q$('c-sub').textContent='Informe a quantidade';return '';}
                total+=soma;
                q$('c-sub').textContent='Subtotal: '+brl(soma);
                return `${n+1}. *Impressões*: ${itens.join('; ')}`;
            }
            if(tr){
                const tt=q$('tt');
                if(tt.dataset.p!==p){
                    tt.dataset.p=p;
                    tt.innerHTML=tr.map((x,i)=>`<option value="${i}">${x[0]}</option>`).join('');
                }
                const [nome,a,b]=tr[tt.value];
                mostrarFoto(q$('tier-foto'),p,nome);
                const preco=(lista,t)=>lista.length>1&&(t==='GG'||t==='XG')?lista[1]:lista[0];
                // texto do cliente numa linha só, sem os sinais usados para montar a mensagem e o PDF
                const limpo=t=>t.replace(/[*=]/g,'-').replace(/\s+/g,' ').trim();
                const linhasTam=[...el.querySelectorAll('.tam')].map(d=>{
                    const q=+d.querySelector('.tam-q').value, obs=d.querySelector('.tam-obs');
                    obs.hidden=!(q>0);
                    d.classList.toggle('usado',q>0);
                    return {t:d.dataset.t,q,obs:limpo(obs.value),d};
                });
                const certo=linhasTam.every(x=>x.q>=0&&Number.isInteger(x.q));
                const total_q=certo?linhasTam.reduce((n,x)=>n+x.q,0):0;
                // o desconto de 10 ou mais vale pela soma de todos os tamanhos
                const faixa=total_q>=10?b:a;
                linhasTam.forEach(x=>x.d.querySelector('small').textContent=brl(preco(faixa,x.t)));
                q$('th').textContent=a.join()!==b.join()?(total_q>=10?'Preço de 10 ou mais unidades aplicado.':'Com 10 ou mais unidades (somando os tamanhos), o preço diminui.'):'';
                if(!total_q){valido=false;q$('c-sub').textContent='Informe a quantidade';return '';}
                const usados=linhasTam.filter(x=>x.q>0);
                const soma=usados.reduce((v,x)=>v+x.q*preco(faixa,x.t),0);
                total+=soma;
                q$('c-sub').textContent=`${total_q} ${total_q>1?'peças':'peça'} | Subtotal: ${brl(soma)}`;
                const detalhe=usados.map(x=>`\n• ${x.t}: ${x.q} x ${brl(preco(faixa,x.t))}${x.obs?' | '+x.obs:''}`).join('');
                const geral=limpo(q$('obs').value);
                return `${n+1}. *${p}*: ${nome}, quantidade ${total_q} = ${brl(soma)}${detalhe}${geral?'\nObservação: '+geral:''}`;
            }
            if(lm){
                const mo=q$('mo');
                if(mo.dataset.p!==p){
                    mo.dataset.p=p;
                    mo.innerHTML=lm.map(([t,v],i)=>`<option value="${i}">${t}: ${brl(v)}</option>`).join('');
                    q$('mq').value=1;
                }
                const [nome,base,nota,min=1]=lm[mo.value];
                const bloco=p==='Blocos', pix=p==='Plaquinhas Pix';
                q$('bl-box').hidden=!bloco;
                const carb=bloco&&q$('carb').checked, num=bloco&&q$('num').checked;
                // acréscimos sobre o preço base: carbonado 50%, numerado 15%, colorido 30% (somam entre si)
                const colorido=bloco&&q$('colorido').checked, tinta=el.querySelector('.tinta:checked').value;
                q$('cores').hidden=colorido;
                q$('cor-nome').textContent=tinta;
                const v=base*(100+(carb?50:0)+(num?15:0)+(colorido?30:0))/100;
                const extra=bloco?`, carbonado: ${carb?'sim':'não'}, numerado: ${num?'sim':'não'}, ${colorido?'colorido':'cor: '+tinta}`:'';
                const foto=q$('md-foto');
                const fotos=FOTOS[p], almofada=p==='Almofadas personalizadas';
                if(fotos){
                    foto.hidden=false;
                    if(foto.getAttribute('src')!==fotos[mo.value])foto.src=fotos[mo.value];
                    foto.alt=(pix?'Plaquinha Pix em ':'Almofada personalizada ')+nome;
                }else mostrarFoto(foto,p,bloco?nome.split(' ')[0]:nome);
                q$('mn').textContent=nota||'';
                q$('mo').parentElement.firstChild.textContent=pix?'Material':almofada?'Tamanho':'Modelo';
                q$('ml').textContent=['Blocos','Cartões de visita'].includes(p)?'Quantidade de pacotes':'Quantidade';
                const q=+q$('mq').value;
                if(!(q>=min&&Number.isInteger(q))){valido=false;q$('c-sub').textContent=min>1?`Pedido mínimo: ${min} unidades`:'Informe a quantidade';return '';}
                total+=v*q;
                q$('c-sub').textContent='Subtotal: '+brl(v*q);
                return `${n+1}. *${p}*: ${nome}${nota?' ('+nota+')':''}${extra}, quantidade ${q} = ${brl(v*q)}`;
            }
            const tem=COM_ILHOS.includes(p);
            q$('i-box').hidden=!tem;
            if(!tem)q$('i').checked=false;
            const ades=p==='Adesivos';
            q$('p-box').hidden=!ades;
            if(!ades)q$('pf').checked=false;
            const placa=p==='Placas em lonas', comVerniz=placa||p==='Lonas';
            q$('pl-box').hidden=!placa;
            q$('v-box').hidden=!comVerniz;
            if(!comVerniz)q$('v').checked=false;
            const lista=TABELAS[p], sel=q$('t');
            if(lista&&sel.dataset.p!==p){
                sel.dataset.p=p;
                sel.innerHTML=Object.entries(lista).map(([t,v])=>`<option value="${t}">${t} cm: ${brl(v)}</option>`).join('')+'<option value="">Tamanho personalizado</option>';
            }
            const tam=lista?sel.value:'';
            q$('t-box').hidden=!lista;
            if(tam){const [l,a]=tam.split('x');q$('w').value=l;q$('h').value=a;}
            q$('w').readOnly=q$('h').readOnly=!!tam;
            const w=+q$('w').value, h=+q$('h').value, q=+q$('q').value;
            if(!(w>0&&h>0&&q>0&&Number.isInteger(q))){valido=false;q$('c-sub').textContent='Preencha os campos';return '';}
            const ilhos=q$('i').checked, perf=q$('pf').checked, fixo=lista&&lista[w+'x'+h], consultar=p==='Quadros'&&!fixo, sub=consultar?0:((fixo||w*h/10000*(perf?95:PRECOS[p]))+(ilhos?15:0))*q;
            // lona e placa: faixas de preço pela área total do item
            const area=w*h*q/10000, verniz=q$('v').checked;
            const tipo=placa?q$('pl').value:'';
            const variacao=placa?q$('pl').selectedOptions[0].text
                :p==='Lonas'?(ilhos&&verniz?'Com ilhós e verniz':ilhos?'Com ilhós':verniz?'Com verniz':'Normal')
                :ades?(perf?'Perfurado':'Normal')
                :tem?(ilhos?'Com ilhós':'Normal'):'';
            mostrarFoto(q$('m2-foto'),p,variacao);
            const [m2,vista]=tipo==='lona'?[95,90]:tipo==='completa'?[area>=5?155:170]:(tipo==='somente'||p==='Lonas')?[70]:[0];
            const final=m2?area*m2+(verniz?area*(area>=5?30:35):0)+(ilhos?15*q:0):sub;
            const abate=vista?area*(m2-vista):0;
            desconto+=abate;
            total+=final;
            if(consultar)pendente=true;
            q$('c-sub').textContent=consultar?'Valor a consultar':'Subtotal: '+brl(final)+(abate?' (à vista '+brl(final-abate)+')':'');
            return `${n+1}. *${p}*: ${w} x ${h} cm, quantidade ${q}${tem?', ilhós: '+(ilhos?'sim':'não'):''}${ades?', perfurado: '+(perf?'sim':'não'):''}${placa?', '+q$('pl').selectedOptions[0].text.toLowerCase():''}${comVerniz?', verniz: '+(verniz?'sim':'não'):''}${abate?' (à vista '+brl(final-abate)+')':''} = ${consultar?'a consultar':brl(final)}`;
        });
        document.dispatchEvent(new Event('selecao:atualizar'));
        $('send').disabled=$('pdf').disabled=!valido;
        const totalTxt=!pendente?brl(total):total>0?brl(total)+' + a consultar':'A consultar';
        itensPdf=linhas; totalPdf=totalTxt;
        vistaPdf=desconto?'Total à vista: '+brl(total-desconto)+(pendente?' + a consultar':''):'';
        $('total').textContent=valido?totalTxt:'—';
        $('vista').textContent=valido?vistaPdf:'';
        msg=`Olá! Quero o orçamento nº ${numero}:\n${linhas.join('\n')}\n*Total estimado:* ${totalTxt}${vistaPdf?'\n*'+vistaPdf+'*':''}`;
    }
    const gerar=()=>String(Math.floor(100000+Math.random()*900000));
    const abrir=n=>{numero=gerar();list.innerHTML='';addItem(n,true);calc();box.showModal();};
    // catálogo com fotos: Carimbos, Canecas e Cartões de visita
    const TPL=document.getElementById('k-imgs');
    const imgTag=(p,k)=>{const el=TPL.content.querySelector(`img[data-p="${p}"][data-i="${k}"]`);return el?el.outerHTML:'';};
    const kbox=document.getElementById('cat'), kgrid=document.getElementById('k-grid');
    let kp='', kcart=new Map();
    const itensCat=p=>{
        const lm=MODELOS[p];
        if(p==='Cartões de visita')return Array.from({length:lm.length/2},(_,g)=>({titulo:'Cartão de visita: '+lm[2*g][0].replace(', frente e verso',''),sub:'',opts:[[2*g,'Frente e verso'],[2*g+1,'Só frente']],img:g}));
        return lm.map(([t],i)=>{
            if(p==='Carimbos'){const [m,...r]=t.split(', ');return {titulo:'Carimbo '+m,sub:r.join(', '),opts:[[i,'']],img:i};}
            return {titulo:'Caneca '+t[0].toLowerCase()+t.slice(1),sub:'',opts:[[i,'']],img:i};
        });
    };
    const atualizaCat=()=>{
        let n=0;kcart.forEach(q=>n+=q);
        document.getElementById('k-n').textContent=n?`${n} ${n>1?'itens':'item'} no pedido`:'Nenhum item no pedido';
        document.getElementById('k-fin').disabled=!n;
        kgrid.querySelectorAll('.cc').forEach(c=>{
            let q=0;c.dataset.idx.split(',').forEach(i=>q+=kcart.get(+i)||0);
            c.querySelector('.cq').textContent=q?`${q} no pedido`:'';
        });
    };

    // ---------- Cartões de visita em 3D (arraste para girar) ----------
    // Os caminhos dos arquivos ficam no bloco <script id="config-cartao-3d">, logo antes do catálogo.
    const CFG=Object.assign({hdri:'',hdriForca:1,versoMesmosCantos:true,tempoMinimoCarregamento:2000,hdriAutoAjuste:true,hdriReferencia:1.05,exposicao:1,arteFrente:'',arteVerso:'',normalFosca:'',normalLisa:'',mascaraFrente:'',mascaraVerso:'',forcaNormalFosca:1,forcaNormalLisa:.6,rugosidadeFosca:.85,rugosidadeLisa:.08,sombra:true,forcaSombra:.3,hdriFundo:false},window.CARTAO_3D||{});
    let viewers=[], raf=0, token=0, recursos=null;
    const CW=9, CH=5, TW=1024, TH=569;
    const formaCartao=(n,espelho)=>{
        const r=.9, R=n==='4'?[r,r,r,r]:n==='2'?(espelho?[0,r,0,r]:[r,0,r,0]):[0,0,0,0]; // [sup. esq., sup. dir., inf. dir., inf. esq.]
        const x0=-CW/2,x1=CW/2,y0=-CH/2,y1=CH/2,s=new THREE.Shape();
        s.moveTo(x0+R[3],y0);
        s.lineTo(x1-R[2],y0);s.quadraticCurveTo(x1,y0,x1,y0+R[2]);
        s.lineTo(x1,y1-R[1]);s.quadraticCurveTo(x1,y1,x1-R[1],y1);
        s.lineTo(x0+R[0],y1);s.quadraticCurveTo(x0,y1,x0,y1-R[0]);
        s.lineTo(x0,y0+R[3]);s.quadraticCurveTo(x0,y0,x0+R[3],y0);
        return s;
    };
    const tela=()=>{const c=document.createElement('canvas');c.width=TW;c.height=TH;return c;};
    const desenhaLogo=(ctx,W,H)=>{
        if(!logoImg.complete||!logoImg.naturalWidth)return;
        const lw=W*.74, lh=lw*logoImg.naturalHeight/logoImg.naturalWidth;
        ctx.drawImage(logoImg,(W-lw)/2,(H-lh)/2,lw,lh);
    };
    // arte padrão (usada se o arquivo de arte não carregar): fundo branco + logo; ou máscara do logo
    const novaTela=(logo,mascara)=>{
        const c=tela(),x=c.getContext('2d');
        if(mascara){
            const t=tela(),tx=t.getContext('2d');desenhaLogo(tx,TW,TH);
            tx.globalCompositeOperation='source-in';tx.fillStyle='#fff';tx.fillRect(0,0,TW,TH);
            x.fillStyle='#000';x.fillRect(0,0,TW,TH);x.drawImage(t,0,0);
        }else{
            x.fillStyle='#fff';x.fillRect(0,0,TW,TH);
            if(logo)desenhaLogo(x,TW,TH);
        }
        return c;
    };
    const tex=(c,cor,espelha)=>{
        const t=new THREE.CanvasTexture(c);
        t.repeat.set((espelha?-1:1)/CW,1/CH);t.offset.set(.5,.5);t.anisotropy=8;
        if(cor)t.encoding=THREE.sRGBEncoding;
        return t;
    };
    const legivel=c=>{try{c.getContext('2d').getImageData(0,0,1,1);return true;}catch(e){return false;}};
    const carregaImg=src=>new Promise(res=>{
        if(!src)return res(null);
        const i=new Image();
        i.onload=()=>res(i);
        i.onerror=()=>{console.warn('Cartão 3D: não foi possível carregar',src);res(null);};
        i.src=src;
    });
    const carregaHdri=()=>new Promise(res=>{
        const u=CFG.hdri;
        if(!u)return res(null);
        const ok=t=>{t.mapping=THREE.EquirectangularReflectionMapping;res(t);};
        const falha=()=>{
            console.warn('Cartão 3D: HDRI não carregado:',u,'usando o HDRI embutido');
            try{
                const bin=atob(window.CARTAO_3D_HDRI_PADRAO||''),buf=new Uint8Array(bin.length);
                for(let i=0;i<bin.length;i++)buf[i]=bin.charCodeAt(i);
                const url=URL.createObjectURL(new Blob([buf]));
                new THREE.RGBELoader().setDataType(THREE.UnsignedByteType).load(url,t=>{URL.revokeObjectURL(url);ok(t);},undefined,()=>res(null));
            }catch(e){res(null);}
        };
        try{
            if(/\.hdr(\?.*)?$/i.test(u)){
                if(!THREE.RGBELoader){console.warn('Cartão 3D: RGBELoader indisponível');return res(null);}
                new THREE.RGBELoader().setDataType(THREE.UnsignedByteType).load(u,ok,undefined,falha);
            }else{
                new THREE.TextureLoader().load(u,t=>{t.encoding=THREE.sRGBEncoding;ok(t);},undefined,falha);
            }
        }catch(e){falha();}
    });
    const carregaRecursos=()=>recursos||(recursos=Promise.all([
        carregaImg(CFG.arteFrente),carregaImg(CFG.arteVerso),carregaImg(CFG.normalFosca),carregaImg(CFG.normalLisa),
        carregaImg(CFG.mascaraFrente),carregaImg(CFG.mascaraVerso),carregaHdri()
    ]).then(([af,av,nf,nl,mf,mv,hdr])=>{
        const luzHdr=luzDoHdri(hdr);
        const ganho=CFG.hdriAutoAjuste&&luzHdr?Math.max(.2,Math.min(6,CFG.hdriReferencia/luzHdr)):1;
        console.info('Cartão 3D: luz do HDRI',luzHdr.toFixed(3),'ajuste',ganho.toFixed(2));
        return {af,av,nf,nl,mf,mv,hdr,ganho};
    }));
    // luz que um HDRI joga sobre a face do cartão voltada para a câmera
    const luzDoHdri=t=>{
        const d=t&&t.image&&t.image.data,W=t&&t.image&&t.image.width,H=t&&t.image&&t.image.height;
        if(!d||t.type!==THREE.UnsignedByteType)return 0;
        let soma=0,peso=0;
        for(let y=0;y<H;y+=4){
            const cl=Math.cos((.5-(y+.5)/H)*Math.PI);
            for(let x=0;x<W;x+=4){
                const frente=Math.sin(((x+.5)/W-.5)*2*Math.PI)*cl;
                if(frente<=0)continue;
                const i=(y*W+x)*4,k=Math.pow(2,d[i+3]-136),p=frente*cl;
                soma+=Math.min(8,(.2126*d[i]+.7152*d[i+1]+.0722*d[i+2])*k)*p;peso+=p;
            }
        }
        return peso?soma/peso:0;
    };
    const cinza=v=>{const n=Math.round(Math.max(0,Math.min(1,v))*255);return 'rgb('+n+','+n+','+n+')';};
    const ladrilho=(ctx,img,alfa,tam=256)=>{
        ctx.globalAlpha=alfa;
        for(let y=0;y<TH;y+=tam)for(let x=0;x<TW;x+=tam)ctx.drawImage(img,x,y,tam,tam);
        ctx.globalAlpha=1;
    };
    // máscara do verniz localizado: branco opaco onde há verniz
    const mascaraAlfa=img=>{
        const m=tela(),x=m.getContext('2d');
        if(img)x.drawImage(img,0,0,TW,TH);else x.drawImage(novaTela(true,true),0,0);
        const d=x.getImageData(0,0,TW,TH),p=d.data;
        for(let i=0;i<p.length;i+=4){const l=p[i];p[i]=p[i+1]=p[i+2]=255;p[i+3]=l;}
        x.putImageData(d,0,0);
        return m;
    };
    // material de uma face do cartão. lado: 'f' (frente) ou 'v' (verso); ligada: false = verso em branco
    function materialFace(rec,modelo,lado,ligada){
        const img=lado==='f'?rec.af:rec.av, msk=lado==='f'?rec.mf:rec.mv;
        const verniz=ligada?modelo.verniz:'nenhum';
        let arte=tela(),ax=arte.getContext('2d');
        ax.fillStyle='#fff';ax.fillRect(0,0,TW,TH);
        if(ligada){
            let ok=false;
            if(img){ax.drawImage(img,0,0,TW,TH);ok=legivel(arte);}
            if(!ok){arte=tela();ax=arte.getContext('2d');ax.fillStyle='#fff';ax.fillRect(0,0,TW,TH);desenhaLogo(ax,TW,TH);}
        }
        const esp=lado==='v';
        const par={side:esp?THREE.BackSide:THREE.FrontSide,map:tex(arte,true,esp),clearcoat:verniz==='nenhum'?0:1,clearcoatRoughness:.03,envMapIntensity:CFG.hdriForca*.4*rec.ganho};
        try{
            const N=tela(),nx=N.getContext('2d'),R=tela(),rx=R.getContext('2d');
            nx.fillStyle='rgb(128,128,255)';nx.fillRect(0,0,TW,TH);
            rx.fillStyle=cinza(verniz==='total'?CFG.rugosidadeLisa:CFG.rugosidadeFosca);rx.fillRect(0,0,TW,TH);
            const base=verniz==='total'?rec.nl:rec.nf;
            if(base)ladrilho(nx,base,verniz==='total'?CFG.forcaNormalLisa:CFG.forcaNormalFosca);
            let cc=null;
            if(verniz==='local'){
                const M=mascaraAlfa(msk);
                if(rec.nl){
                    const L=tela(),lx=L.getContext('2d');
                    lx.fillStyle='rgb(128,128,255)';lx.fillRect(0,0,TW,TH);
                    ladrilho(lx,rec.nl,CFG.forcaNormalLisa);
                    lx.globalCompositeOperation='destination-in';lx.drawImage(M,0,0);
                    nx.drawImage(L,0,0);
                }
                const L2=tela(),l2=L2.getContext('2d');
                l2.fillStyle=cinza(CFG.rugosidadeLisa);l2.fillRect(0,0,TW,TH);
                l2.globalCompositeOperation='destination-in';l2.drawImage(M,0,0);
                rx.drawImage(L2,0,0);
                cc=tela();const cx=cc.getContext('2d');cx.fillStyle='#000';cx.fillRect(0,0,TW,TH);cx.drawImage(M,0,0);
            }
            if(!legivel(N)||!legivel(R))throw new Error('texturas bloqueadas pelo navegador');
            par.normalMap=tex(N,false,esp);par.roughnessMap=tex(R,false,esp);par.roughness=1;
            if(cc)par.clearcoatMap=tex(cc,false,esp);
        }catch(e){
            // texturas indisponíveis (por exemplo, abrindo o HTML direto do arquivo): usa valores simples
            console.warn('Cartão 3D: usando material simples.',e.message);
            par.roughness=verniz==='nenhum'?CFG.rugosidadeFosca:.3;
            if(verniz==='local')par.clearcoatMap=tex(novaTela(true,true),false,esp);
        }
        return new THREE.MeshPhysicalMaterial(par);
    }
    const liberaMaterial=m=>{
        ['map','normalMap','roughnessMap','clearcoatMap'].forEach(k=>m[k]&&m[k].dispose());
        m.dispose();
    };
    function criaCartao(host,modelo,rec,comVerso){
        const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
        const size=Math.max(120,host.clientWidth);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
        renderer.setSize(size,size);
        renderer.outputEncoding=THREE.sRGBEncoding;
        renderer.shadowMap.enabled=CFG.sombra!==false;
        renderer.shadowMap.type=THREE.PCFShadowMap;
        renderer.toneMapping=THREE.NoToneMapping;   // sem filtro de cinema, para as cores da arte não desbotarem
        renderer.toneMappingExposure=CFG.exposicao;
        renderer.domElement.style.cssText='width:100%;height:100%;display:block;cursor:grab;touch-action:pan-y';
        host.innerHTML='';host.appendChild(renderer.domElement);
        const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(35,1,.1,100);
        cam.position.set(0,0,17.5);
        const luz=new THREE.DirectionalLight(0xffffff,.3*CFG.exposicao);
        luz.position.set(-4,6,9);
        luz.castShadow=CFG.sombra!==false;
        luz.shadow.mapSize.set(512,512);luz.shadow.radius=6;
        Object.assign(luz.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40});
        luz.shadow.bias=-.0004;
        scene.add(luz);
        if(rec.hdr){
            const pm=new THREE.PMREMGenerator(renderer);
            const env=pm.fromEquirectangular(rec.hdr).texture;
            scene.environment=env;
            if(CFG.hdriFundo)scene.background=env;
            pm.dispose();
            scene.add(new THREE.AmbientLight(0xffffff,.03*CFG.exposicao));
        }else{
            scene.add(new THREE.AmbientLight(0xffffff,.65));
            const l2=new THREE.DirectionalLight(0xffffff,.35);l2.position.set(-6,-3,5);scene.add(l2);
        }
        const foco=new THREE.PointLight(0xffffff,.45*CFG.exposicao,16,1);foco.position.set(-5,4,4);scene.add(foco);
        if(CFG.sombra!==false){
            const chao=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.ShadowMaterial({opacity:CFG.forcaSombra}));
            chao.position.z=-1.6;chao.receiveShadow=true;scene.add(chao);
        }
        const grupo=new THREE.Group();scene.add(grupo);
        const D=.05, B=.012;   // espessura do miolo e do chanfro da borda
        const geometrias=espelho=>{
            const forma=formaCartao(modelo.forma,espelho);
            return {corpo:new THREE.ExtrudeGeometry(forma,{depth:D,bevelEnabled:true,bevelThickness:B,bevelSize:B,bevelSegments:2,curveSegments:24}),
                    face:new THREE.ShapeGeometry(forma,24)};
        };
        // gF: formato visto pela frente. gV: espelhado, para o verso mostrar os cantos nas mesmas posições da frente.
        const gF=geometrias(false), gV=CFG.versoMesmosCantos?geometrias(true):gF;
        const corpo=new THREE.Mesh(gF.corpo,new THREE.MeshStandardMaterial({color:0xf2f1ee,roughness:.85,envMapIntensity:CFG.hdriForca*.4*rec.ganho}));
        corpo.position.z=-D/2;corpo.castShadow=true;grupo.add(corpo);
        const zf=D/2+B+.001;
        const frente=new THREE.Mesh(gF.face,materialFace(rec,modelo,'f',true));frente.position.z=zf;grupo.add(frente);
        const verso=new THREE.Mesh(gF.face,materialFace(rec,modelo,'v',comVerso));verso.position.z=-zf;grupo.add(verso);
        // troca o formato quando o cartão está de lado, então a troca não é percebida
        const ajustaCantos=()=>{
            const g=Math.cos(grupo.rotation.x)*Math.cos(grupo.rotation.y)<0?gV:gF;
            corpo.geometry=g.corpo;frente.geometry=verso.geometry=g.face;
        };
        grupo.rotation.set(-.12,.45,0);
        const v={renderer,scene,cam,grupo,ajustaCantos,host,ultimo:0,drag:false,
            setVerso(com){const antigo=verso.material;verso.material=materialFace(rec,modelo,'v',com);liberaMaterial(antigo);}};
        const el=renderer.domElement;let px=0,py=0;
        el.addEventListener('pointerdown',e=>{v.drag=true;px=e.clientX;py=e.clientY;v.ultimo=performance.now();el.setPointerCapture(e.pointerId);el.style.cursor='grabbing';});
        el.addEventListener('pointermove',e=>{
            if(!v.drag)return;
            grupo.rotation.y+=(e.clientX-px)*.012;
            grupo.rotation.x=Math.max(-1.1,Math.min(1.1,grupo.rotation.x+(e.clientY-py)*.012));
            px=e.clientX;py=e.clientY;v.ultimo=performance.now();
        });
        const solta=()=>{v.drag=false;v.ultimo=performance.now();el.style.cursor='grab';};
        el.addEventListener('pointerup',solta);el.addEventListener('pointercancel',solta);
        return v;
    }
    function loop(){
        raf=requestAnimationFrame(loop);
        const agora=performance.now();
        viewers.forEach(v=>{
            if(!v.drag&&agora-v.ultimo>2500){
                v.grupo.rotation.y+=.006;
                v.grupo.rotation.x+=(-.12-v.grupo.rotation.x)*.04;
            }
            const q=v.host.getBoundingClientRect();
            if(q.bottom<0||q.top>window.innerHeight)return;
            v.ajustaCantos();
            v.renderer.render(v.scene,v.cam);
        });
    }
    function parar3D(){
        token++;
        cancelAnimationFrame(raf);raf=0;
        viewers.forEach(v=>{v.renderer.dispose();v.renderer.forceContextLoss&&v.renderer.forceContextLoss();});
        viewers=[];
    }
    kbox.addEventListener('close',parar3D);
    function iniciar3D(){
        parar3D();
        const meu=token, inicio=performance.now();
        const hosts=[...kgrid.querySelectorAll('.cc')].filter(c=>c.querySelector('.c3d'));
        hosts.forEach(c=>{c.querySelector('.c3d').innerHTML='<div class="carga" role="img" aria-label="Carregando o cartão em 3D"><svg viewBox="0 0 2508 1484" aria-hidden="true"><polygon fill="#EB268F" points="454,0 1213,0 1288,126 910,742 897,742"/></svg><svg viewBox="0 0 2508 1484" aria-hidden="true"><polygon fill="#FFF112" points="454,0 829,628 759,742 0,742"/></svg><svg viewBox="0 0 2508 1484" aria-hidden="true"><polygon fill="#0AAB5F" points="18,742 777,742 1213,1484 454,1484"/></svg><svg viewBox="0 0 2508 1484" aria-hidden="true"><polygon fill="#000066" points="842,853 1366,0 1749,612 1213,1484"/></svg><svg viewBox="0 0 2508 1484" aria-hidden="true"><polygon fill="#00AFF0" points="1366,0 2125,0 2508,612 1749,612"/></svg></div>';});
        const espera=logoImg.complete?Promise.resolve():new Promise(r=>{logoImg.onload=r;logoImg.onerror=r;});
        Promise.all([carregaRecursos(),espera]).then(async([rec])=>{
            if(meu!==token||!kbox.open)return;
            // a animação de carregamento fica visível por pelo menos CFG.tempoMinimoCarregamento
            const falta=CFG.tempoMinimoCarregamento-(performance.now()-inicio);
            if(falta>0)await new Promise(ok=>setTimeout(ok,falta));
            // um cartão por vez, deixando a tela atualizar entre eles
            for(const card of hosts){
                await new Promise(ok=>requestAnimationFrame(()=>setTimeout(ok,0)));
                if(meu!==token||!kbox.open)return;
                const host=card.querySelector('.c3d');
                const t=card.querySelector('h4').textContent.toLowerCase();
                const modelo={
                    forma:t.includes('4 cantos')?'4':t.includes('2 cantos')?'2':'reto',
                    verniz:t.includes('verniz localizado')?'local':t.includes('envernizado')?'total':'nenhum'
                };
                const sel=card.querySelector('.ko');
                try{
                    const v=criaCartao(host,modelo,rec,!sel||sel.selectedIndex===0);card._v=v;viewers.push(v);
                    v.ajustaCantos();v.renderer.render(v.scene,v.cam);
                    if(!raf)loop();
                }catch(err){
                    console.warn('Cartão 3D: WebGL indisponível, mostrando o cartão plano.',err);
                    const c=novaTela(true);c.style.cssText='width:100%;height:auto;border-radius:12px';host.innerHTML='';host.appendChild(c);
                }
            }
        });
    }
    const abrirCat=p=>{
        kp=p;kcart=new Map();
        document.getElementById('k-name').textContent=p==='Cartões de visita'?'Cartões de visita':p;
        kgrid.innerHTML=itensCat(p).map(it=>{
            const lm=MODELOS[p],preco=brl(lm[it.opts[0][0]][1]);
            const sel=it.opts.length>1?`<select class="ko" aria-label="Opção">${it.opts.map(([i,t])=>`<option value="${i}">${t}: ${brl(lm[i][1])}</option>`).join('')}</select>`:`<p class="kp">${preco}</p>`;
            return `<article class="cc" data-idx="${it.opts.map(o=>o[0]).join(',')}"><h4>${it.titulo}</h4><small>${it.sub}</small>${p==='Cartões de visita'?'<div class="cimg c3d"></div><p class="dica">'+(location.protocol==='file:'?'Prévia simplificada: abra por um servidor':'Arraste para girar o cartão')+'</p>':'<div class="cimg">'+imgTag(p,it.img)+'</div>'}${sel}<button type="button" class="ka">Adicionar</button><span class="cq"></span></article>`;
        }).join('');
        atualizaCat();kbox.showModal();
        if(p==='Cartões de visita')iniciar3D();
    };
    kgrid.addEventListener('change',e=>{
        const s=e.target.closest('.ko');if(!s)return;
        const c=s.closest('.cc');if(c&&c._v)c._v.setVerso(s.selectedIndex===0);
    });
    kgrid.addEventListener('click',e=>{
        const b=e.target.closest('.ka');if(!b)return;
        const c=b.closest('.cc'),s=c.querySelector('.ko'),i=s?+s.value:+c.dataset.idx;
        kcart.set(i,(kcart.get(i)||0)+1);atualizaCat();
    });
    document.getElementById('k-fin').onclick=()=>{
        const ents=[...kcart];if(!ents.length)return;
        kbox.close();numero=gerar();list.innerHTML='';
        ents.forEach((_,i)=>addItem(kp,i===0));
        calc();
        [...list.children].forEach((el,i)=>{el.querySelector('.mo').value=ents[i][0];el.querySelector('.mq').value=ents[i][1];});
        calc();box.showModal();
    };
    // ---------- pesquisa de produtos e modelos dentro do orçamento ----------
    const nomesModelos=p=>[...(MODELOS[p]||[]),...(TIERS[p]||[])].map(m=>m[0]);
    window.MODELOS_BUSCA=Object.fromEntries(Object.keys(PRECOS).map(p=>[p,nomesModelos(p).join(' ')]));
    const INDICE=Object.keys(PRECOS).flatMap(p=>[{p,i:null,titulo:p},...nomesModelos(p).map((m,i)=>({p,i,titulo:p+': '+m}))]);
    const procurar=q=>INDICE.map(r=>({...r,pontos:q?Busca.pontos(q,r.titulo,(productsData.find(x=>x.name===r.p)||{}).desc||''):(r.i===null?1:0)}))
        .filter(r=>r.pontos).sort((a,b)=>b.pontos-a.pontos||(a.i!==null)-(b.i!==null)).slice(0,q?12:INDICE.length);
    const mostrar=el=>{
        const q=el.querySelector('.pesq-txt').value.trim(), alvo=el.querySelector('.pesq-lista'), achados=procurar(q);
        alvo.replaceChildren(...achados.map(r=>{
            const b=document.createElement('button');b.type='button';b.textContent=r.titulo;
            b.onclick=()=>escolher(el,r);return b;
        }));
        if(!achados.length)alvo.textContent='Nada encontrado. Tente outra palavra.';
    };
    const pesquisa=(el,abre)=>{
        el.querySelector('.pesq').hidden=!abre;
        el.querySelector('.lupa').setAttribute('aria-expanded',abre);
        if(abre){const t=el.querySelector('.pesq-txt');t.value='';mostrar(el);t.focus();}
    };
    function escolher(el,r){
        const sel=el.querySelector('select.p');
        el.dataset.produto=r.p;
        if(sel)sel.value=r.p;else el.querySelector('.c-titulo').textContent=r.p;
        pesquisa(el,false);calc();
        if(r.i!==null){el.querySelector(TIERS[r.p]?'.tt':'.mo').value=r.i;calc();}
        el.querySelector('.lupa').focus();
    }
    list.addEventListener('click',e=>{
        const b=e.target.closest('.lupa');if(!b)return;
        const el=b.closest('.c-item');pesquisa(el,el.querySelector('.pesq').hidden);
    });
    list.addEventListener('input',e=>{if(e.target.classList.contains('pesq-txt'))mostrar(e.target.closest('.c-item'));});
    list.addEventListener('keydown',e=>{
        const caixa=e.target.closest('.pesq');if(!caixa)return;
        const el=caixa.closest('.c-item');
        if(e.key==='Escape'){e.preventDefault();pesquisa(el,false);el.querySelector('.lupa').focus();}
        if(e.key==='Enter'&&e.target.classList.contains('pesq-txt')){e.preventDefault();caixa.querySelector('.pesq-lista button')?.click();}
    });
    window.openCalc=n=>['Carimbos','Canecas','Cartões de visita'].includes(n)?abrirCat(n):abrir(n);
    $('pdf').onclick=()=>{
        if(!window.jspdf){alert('Não foi possível gerar o PDF. Verifique a internet e recarregue a página.');return;}
        const doc=new window.jspdf.jsPDF();
        const navy=[16,24,72], cinza=[75,85,99];
        const texto=(t,x,y,tam,neg,cor=navy,align='left')=>{
            doc.setFont('helvetica',neg?'bold':'normal').setFontSize(tam).setTextColor(...cor);
            doc.text(t,x,y,{align});
        };
        const linha=y=>{doc.setDrawColor(200,204,212).setLineWidth(0.4);doc.line(22,y,188,y);};
        let y;
        const caber=alt=>{if(y+alt>268){doc.addPage();y=22;}};
        doc.addImage(logoPng(),'PNG',42.7,21.8,125,125*311/1200);
        texto('WhatsApp: (91) 99155-9855 | Instagram: @graficadrsilva',105,60.5,10,false,cinza,'center');
        texto('Orçamento nº '+numero,105,75.5,24,true,navy,'center');
        texto('Data: '+new Date().toLocaleDateString('pt-BR'),105,87,12,false,cinza,'center');
        linha(95); y=104;
        itensPdf.forEach(item=>{
            const [principal,...detalhes]=item.split('\n');
            const [,n,nome,resto]=principal.match(/^(\d+\. )\*(.+?)\*: (.*)$/);
            const titulo=n+nome+':';
            if(nome==='Impressões'){
                caber(16);
                texto(titulo,22,y,11,true); y+=8;
                resto.split('; ').forEach(r=>{
                    caber(8);
                    const [desc,valor]=r.split(' = ');
                    texto(desc,22,y,11); texto(valor,188,y,11,false,navy,'right'); y+=7.7;
                });
                y-=5;
            }else{
                caber(14);
                const [desc,valor]=resto.split(' = ');
                texto(titulo,22,y,11,true);
                const x=22+doc.getTextWidth(titulo+' ');
                doc.setFont('helvetica','normal');
                const partes=doc.splitTextToSize(desc,160-x);
                texto(partes,x,y,11); texto(valor,188,y,11,false,navy,'right');
                y+=(partes.length-1)*5;
                doc.setFont('helvetica','normal').setFontSize(10);
                detalhes.forEach(d=>doc.splitTextToSize(d,160).forEach(l=>{
                    const antes=doc.getNumberOfPages();
                    caber(6);
                    y+=doc.getNumberOfPages()>antes?0:6;
                    texto(l,26,y,10,false,cinza);
                }));
            }
            linha(y+5); y+=15;
        });
        caber(30);
        doc.setFillColor(221,228,242).roundedRect(22,y,166,15.5,1,1,'F');
        texto('Total estimado: '+totalPdf,105,y+10,16,true,navy,'center');
        if(vistaPdf)texto(vistaPdf,105,y+22,12,true,navy,'center');
        texto('Valor estimado. Confirme material, acabamento e prazo com a gráfica.',105,y+(vistaPdf?29:23),9,false,cinza,'center');
        const paginas=doc.getNumberOfPages();
        for(let p=1;p<=paginas;p++){
            doc.setPage(p);
            texto('D.R. Silva Gráfica & Malharia',22,280.5,8,false,[100,116,139]);
            texto(`Página ${p} de ${paginas}`,188,280.5,8,false,[100,116,139],'right');
        }
        doc.save(`Gráfica DR Silva ${numero} - Orçamento.pdf`);
    };
    $('add').onclick=()=>{const el=addItem(list.firstElementChild.dataset.produto,false);calc();el.scrollIntoView({block:'nearest'});};
    list.addEventListener('click',e=>{
        const b=e.target.closest('[data-passo]');if(!b)return;
        const i=b.parentElement.querySelector('.tam-q');
        i.value=Math.max(0,(Math.floor(+i.value)||0)+ +b.dataset.passo);
        calc();
    });
    // tocar no número seleciona tudo, para digitar por cima
    list.addEventListener('focusin',e=>{if(e.target.classList.contains('tam-q'))e.target.select();});
    list.addEventListener('click',e=>{if(e.target.classList.contains('c-del')){e.target.closest('.c-item').remove();calc();}});
    box.addEventListener('input',calc);
    box.addEventListener('change',calc);
    $('send').onclick=()=>window.open('https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodeURIComponent(msg),'_blank');
})();
