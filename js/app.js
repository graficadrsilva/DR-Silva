        // Número do WhatsApp da Gráfica (substitua pelo número real com DDI e DDD)
        const PRECOS = { Adesivos: 80, Lonas: 70, 'Placas em lonas': 170, Banners: 90, Faixas: 90, Papel: 30, 'Impressões': 'tabela', 'Wind banner': 'opcoes', Quadros: 'tamanhos', 'Imã': 350, 'Uniformes esportivos': 'faixas', 'Camisas — Estampa total': 'faixas', 'Camisas — Estampa total gola polo': 'faixas', 'Camisas sociais': 'faixas', 'Cartões de visita': 'modelos', 'Carimbos': 'modelos', 'Cavaletes': 'modelos', 'Canecas': 'modelos', 'Crachás': 'modelos', 'Blocos': 'modelos', 'Plaquinhas Pix': 'modelos', 'Adesivo no PVC': 250, 'Almofadas personalizadas': 'modelos' };
        const WHATSAPP_NUMBER = '5591991559855';

        // Catálogo completo com todas as 6 categorias e todos os 32 itens solicitados
        const productsData = [
            // 1. Uniformes e vestuário
            { name: 'Uniformes esportivos', category: 'uniformes', categoryLabel: 'Uniformes e vestuário', icon: 'shirt', badgeColor: 'bg-purple-100 text-purple-700', desc: 'Conjuntos personalizados com sublimação total de alta durabilidade.' },
            { name: 'Uniformes escolares', category: 'uniformes', categoryLabel: 'Uniformes e vestuário', icon: 'graduation-cap', badgeColor: 'bg-purple-100 text-purple-700', desc: 'Fardamento confortável e resistente para escolas e instituições.' },
            { name: 'Camisas — Estampa total gola polo', category: 'uniformes', categoryLabel: 'Uniformes e vestuário', icon: 'shirt', badgeColor: 'bg-purple-100 text-purple-700', desc: 'Elegância e padrão profissional com bordado ou estampa.' },
            { name: 'Camisas — Estampa total', category: 'uniformes', categoryLabel: 'Uniformes e vestuário', icon: 'shirt', badgeColor: 'bg-purple-100 text-purple-700', desc: 'Camisas com estampa em toda a peça, em vários tecidos.' },
            { name: 'Camisas sociais', category: 'uniformes', categoryLabel: 'Uniformes e vestuário', icon: 'briefcase', badgeColor: 'bg-purple-100 text-purple-700', desc: 'Acabamento impecável para equipes corporativas e atendimento.' },
            { name: 'Abadás', category: 'uniformes', categoryLabel: 'Uniformes e vestuário', icon: 'sparkles', badgeColor: 'bg-purple-100 text-purple-700', desc: 'Cores vibrantes e tecido leve para festas, eventos e blocos.' },

            // 2. Personalização e brindes
            { name: 'Quadros', category: 'brindes', categoryLabel: 'Personalização e brindes', icon: 'frame', badgeColor: 'bg-pink-100 text-pink-700', desc: 'Lona esticada no metalon, em tamanhos prontos ou sob medida.' },
            { name: 'Bordados', category: 'brindes', categoryLabel: 'Personalização e brindes', icon: 'scissors', badgeColor: 'bg-pink-100 text-pink-700', desc: 'Bordados computadorizados de alta definição em peças e acessórios.' },
            { name: 'Acrílicos', category: 'brindes', categoryLabel: 'Personalização e brindes', icon: 'box', badgeColor: 'bg-pink-100 text-pink-700', desc: 'Peças, chaveiros, displays e homenagens em acrílico sob medida.' },
            { name: 'Plaquinhas Pix', category: 'brindes', categoryLabel: 'Personalização e brindes', icon: 'qr-code', badgeColor: 'bg-pink-100 text-pink-700', desc: 'Plaquinhas para receber por Pix, em acrílico ou PVC.' },
            { name: 'Almofadas personalizadas', category: 'brindes', categoryLabel: 'Personalização e brindes', icon: 'sofa', badgeColor: 'bg-pink-100 text-pink-700', desc: 'Almofadas com a sua arte, nos tamanhos 35x35 e 40x40 cm.' },
            { name: 'Troféus', category: 'brindes', categoryLabel: 'Personalização e brindes', icon: 'trophy', badgeColor: 'bg-pink-100 text-pink-700', desc: 'Troféus personalizados para campeonatos, eventos e premiações.' },
            { name: 'Medalhas', category: 'brindes', categoryLabel: 'Personalização e brindes', icon: 'medal', badgeColor: 'bg-pink-100 text-pink-700', desc: 'Medalhas com fita personalizada e acabamento premium.' },
            { name: 'Carimbos', category: 'brindes', categoryLabel: 'Personalização e brindes', icon: 'stamp', badgeColor: 'bg-pink-100 text-pink-700', desc: 'Carimbos automáticos e de madeira personalizados na hora.' },
            { name: 'Canecas', category: 'brindes', categoryLabel: 'Personalização e brindes', icon: 'coffee', badgeColor: 'bg-pink-100 text-pink-700', desc: 'Canecas personalizadas em vários modelos.' },

            // 3. Gráfica e impressões
            { name: 'Xerox', category: 'grafica', categoryLabel: 'Gráfica e impressões', icon: 'copy', badgeColor: 'bg-blue-100 text-blue-700', desc: 'Cópias rápidas em preto e branco ou coloridas com nitidez.' },
            { name: 'Impressões', category: 'grafica', categoryLabel: 'Gráfica e impressões', icon: 'printer', badgeColor: 'bg-blue-100 text-blue-700', desc: 'Impressões digitais em diversos papéis e formatos.' },
            { name: 'Adesivos', category: 'grafica', categoryLabel: 'Gráfica e impressões', icon: 'sticker', badgeColor: 'bg-blue-100 text-blue-700', desc: 'Adesivos em vinil com corte eletrônico para rótulos e brindes.' },
            { name: 'Adesivo no PVC', category: 'grafica', categoryLabel: 'Gráfica e impressões', icon: 'sticker', badgeColor: 'bg-blue-100 text-blue-700', desc: 'Adesivo aplicado em placa de PVC, sob medida.' },
            { name: 'Imã', category: 'grafica', categoryLabel: 'Gráfica e impressões', icon: 'magnet', badgeColor: 'bg-blue-100 text-blue-700', desc: 'Adesivo no imã, no tamanho que você precisar.' },
            { name: 'Panfletos', category: 'grafica', categoryLabel: 'Gráfica e impressões', icon: 'file-text', badgeColor: 'bg-blue-100 text-blue-700', desc: 'Material promocional com cores vivas para divulgar seu negócio.' },
            { name: 'Cartões de visita', category: 'grafica', categoryLabel: 'Gráfica e impressões', icon: 'credit-card', badgeColor: 'bg-blue-100 text-blue-700', desc: 'Apresentação profissional em papel couchê e verniz localizado.' },
            { name: 'Blocos', category: 'grafica', categoryLabel: 'Gráfica e impressões', icon: 'notebook-pen', badgeColor: 'bg-blue-100 text-blue-700', desc: 'Blocos de pedidos, recibos, orçamentos e receituários.' },
            { name: 'Cupons', category: 'grafica', categoryLabel: 'Gráfica e impressões', icon: 'ticket', badgeColor: 'bg-blue-100 text-blue-700', desc: 'Cupons numerados, rifas e vales para sorteios e promoções.' },
            { name: 'Banners', category: 'grafica', categoryLabel: 'Gráfica e impressões', icon: 'flag', badgeColor: 'bg-blue-100 text-blue-700', desc: 'Banners com bastão e cordinha em lona de alta resolução.' },
            { name: 'Faixas', category: 'grafica', categoryLabel: 'Gráfica e impressões', icon: 'ruler', badgeColor: 'bg-blue-100 text-blue-700', desc: 'Faixas sob medida para promoções, eventos e sinalização.' },
            { name: 'Papel', category: 'grafica', categoryLabel: 'Gráfica e impressões', icon: 'file', badgeColor: 'bg-blue-100 text-blue-700', desc: 'Impressão em papel no tamanho que você precisar.' },

            // 4. Comunicação visual
            { name: 'Fachadas', category: 'comunicacao', categoryLabel: 'Comunicação visual', icon: 'store', badgeColor: 'bg-cyan-100 text-cyan-800', desc: 'Projetos completos para destacar a frente da sua empresa.' },
            { name: 'Cavaletes', category: 'comunicacao', categoryLabel: 'Comunicação visual', icon: 'presentation', badgeColor: 'bg-cyan-100 text-cyan-800', desc: 'Cavaletes dupla face resistentes para calçadas e promoções.' },
            { name: 'Lonas', category: 'comunicacao', categoryLabel: 'Comunicação visual', icon: 'image', badgeColor: 'bg-cyan-100 text-cyan-800', desc: 'Impressão em lona frontlight ou backlight sob medida.' },
            { name: 'Placas em lonas', category: 'comunicacao', categoryLabel: 'Comunicação visual', icon: 'square', badgeColor: 'bg-cyan-100 text-cyan-800', desc: 'Placas com estrutura metálica e lona tensionada de alto impacto.' },
            { name: 'Placas em ACM', category: 'comunicacao', categoryLabel: 'Comunicação visual', icon: 'layout-template', badgeColor: 'bg-cyan-100 text-cyan-800', desc: 'Sofisticação, resistência climática e acabamento moderno em ACM.' },
            { name: 'Placas em letra caixa', category: 'comunicacao', categoryLabel: 'Comunicação visual', icon: 'type', badgeColor: 'bg-cyan-100 text-cyan-800', desc: 'Letras em alto-relevo que trazem elegância e destaque à marca.' },

            // 5. Materiais publicitários
            { name: 'Panfletos', category: 'publicitarios', categoryLabel: 'Materiais publicitários', icon: 'file-text', badgeColor: 'bg-amber-100 text-amber-800', desc: 'Distribuição promocional de alto alcance para campanhas e ofertas.' },
            { name: 'Wind banner', category: 'publicitarios', categoryLabel: 'Materiais publicitários', icon: 'flag', badgeColor: 'bg-amber-100 text-amber-800', desc: 'Comunicação direta e chamativa para eventos e pontos de venda.' },
            { name: 'Adesivos', category: 'publicitarios', categoryLabel: 'Materiais publicitários', icon: 'sticker', badgeColor: 'bg-amber-100 text-amber-800', desc: 'Sinalização, vitrines e divulgação criativa em diversas superfícies.' },
            { name: 'Cartões de visita', category: 'publicitarios', categoryLabel: 'Materiais publicitários', icon: 'credit-card', badgeColor: 'bg-amber-100 text-amber-800', desc: 'A primeira impressão da sua marca sempre na mão do cliente.' },

            // 6. Outros serviços
            { name: 'Crachás', category: 'outros', categoryLabel: 'Outros serviços', icon: 'badge-check', badgeColor: 'bg-emerald-100 text-emerald-800', desc: 'Crachás de identificação em PVC com cordão personalizado.' },
        ];

        let activeCategory = 'todos';
        let searchQuery = '';

        // Renderiza os cards de produtos
        function renderProducts() {
            const grid = document.getElementById('products-grid');
            const emptyState = document.getElementById('empty-state');

            const filtered = productsData
                .filter(item => activeCategory === 'todos' || item.category === activeCategory)
                .map(item => ({ item, p: searchQuery ? Busca.pontos(searchQuery, item.name + ' ' + (window.MODELOS_BUSCA?.[item.name] || ''), item.categoryLabel + ' ' + item.desc) : 1 }))
                .filter(r => r.p)
                .sort((a, b) => b.p - a.p)
                .map(r => r.item);

            if (filtered.length === 0) {
                grid.innerHTML = '';
                emptyState.classList.remove('hidden');
                return;
            }

            emptyState.classList.add('hidden');
            grid.innerHTML = filtered.map(item => `
                <div class="card-hover bg-slate-50/70 hover:bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-brand-royal/30 hover:shadow-xl hover:shadow-slate-200/60 flex flex-col justify-between">
                    <div>
                        <div class="flex items-start justify-between gap-3 mb-4">
                            <div class="w-11 h-11 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-brand-royal">
                                <i data-lucide="${item.icon}" class="w-5 h-5"></i>
                            </div>
                            <span class="text-[10px] font-bold px-2.5 py-1 rounded-full ${item.badgeColor}">
                                ${item.categoryLabel}
                            </span>
                        </div>
                        <h3 class="font-display font-bold text-base text-brand-navy">${item.name}</h3>
                        <p class="text-xs text-slate-500 mt-1.5 leading-relaxed">${item.desc}</p>
                    </div>
                    <button onclick="${PRECOS[item.name] ? 'openCalc' : 'openQuoteModal'}('${item.name}')" class="mt-5 w-full py-2.5 px-4 rounded-xl bg-white hover:bg-brand-whatsapp text-brand-navy hover:text-white border border-slate-200 hover:border-brand-whatsapp font-semibold text-xs flex items-center justify-center gap-2 transition-all">
                        ${PRECOS[item.name] ? '<i data-lucide="calculator" class="w-4 h-4"></i>' : '<i class="wa w-4 h-4"></i>'}
                        ${PRECOS[item.name] ? 'Calcular' : 'Pedir Orçamento'}
                    </button>
                </div>
            `).join('');

            // Reinicializa os ícones Lucide nos cards recém-criados
            lucide.createIcons();
        }

        // Seleciona categoria via botão externo (ex: cards "Nossos Serviços")
        function filterCategory(category) {
            activeCategory = category;
            document.querySelectorAll('.tab-btn').forEach(btn => {
                if (btn.dataset.category === category) {
                    btn.classList.add('tab-active');
                    btn.classList.remove('bg-slate-100', 'text-slate-700');
                } else {
                    btn.classList.remove('tab-active');
                    btn.classList.add('bg-slate-100', 'text-slate-700');
                }
            });
            renderProducts();
        }

        // Event Listeners das Abas
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                filterCategory(btn.dataset.category);
            });
        });

        // Busca em tempo real
        document.getElementById('search-input').addEventListener('input', (e) => {
            searchQuery = e.target.value.trim();
            renderProducts();
        });

        // Controle do Menu Mobile
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
        });

        // Modal de Orçamento
        const quoteModal = document.getElementById('quote-modal');
        function openQuoteModal(productName) {
            document.getElementById('modal-product').value = productName;
            const foto = document.getElementById('modal-foto');
            foto.hidden = true;
            foto.removeAttribute('src');
            mostrarFoto(foto, productName);
            quoteModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
        function closeQuoteModal() {
            quoteModal.classList.add('hidden');
            document.body.style.overflow = '';
        }
        quoteModal.addEventListener('click', (e) => {
            if (e.target === quoteModal) closeQuoteModal();
        });

        // Envio do Modal para WhatsApp
        document.getElementById('modal-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const product = document.getElementById('modal-product').value;
            const name = document.getElementById('modal-name').value.trim();
            const qty = document.getElementById('modal-qty').value.trim();
            const notes = document.getElementById('modal-notes').value.trim();

            let message = `Olá, Gráfica & Malharia D.R. SILVA! Me chamo *${name}* e gostaria de solicitar um orçamento para:\n\n`;
            message += `📌 *Produto:* ${product}\n`;
            if (qty) message += `🔢 *Quantidade:* ${qty}\n`;
            if (notes) message += `📝 *Observações:* ${notes}\n`;

            const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
            closeQuoteModal();
            e.target.reset();
        });

        // Envio do Formulário da Seção de Contato para WhatsApp
        document.getElementById('contact-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name').value.trim();
            const phone = document.getElementById('contact-phone').value.trim();
            const product = document.getElementById('contact-product').value.trim();
            const qty = document.getElementById('contact-qty').value.trim();
            const msg = document.getElementById('contact-message').value.trim();

            let text = `Olá, Gráfica & Malharia D.R. SILVA! Solicito um orçamento:\n\n`;
            text += `👤 *Nome:* ${name}\n`;
            text += `📱 *Telefone:* ${phone}\n`;
            text += `📌 *Produto/Serviço:* ${product}\n`;
            if (qty) text += `🔢 *Quantidade:* ${qty}\n`;
            if (msg) text += `📝 *Detalhes:* ${msg}\n`;

            const feedback = document.getElementById('form-feedback');
            feedback.classList.remove('hidden');

            setTimeout(() => {
                const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
                window.open(url, '_blank');
                e.target.reset();
                setTimeout(() => feedback.classList.add('hidden'), 4000);
            }, 600);
        });

        // Inicialização
        document.querySelector('[data-category="todos"]').textContent = `Todos (${productsData.length})`;
        document.getElementById('current-year').textContent = new Date().getFullYear();
        renderProducts();
        lucide.createIcons();
    
