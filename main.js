// ========== GOOGLE AI MASTERY - MAIN.JS ==========
// Lógica completa da aplicação

// ========== ESTADO DA APLICAÇÃO ==========
let state = {
    user: {
        nome: "Usuário",
        xp: 0,
        nivel: 1,
        nomeNivel: "Iniciante",
        streak: 0,
        ultimaVisita: null
    },
    progresso: {
        licoesCompletas: [],
        quizzesCompletos: [],
        badgesDesbloqueados: [],
        automacoesStatus: {}
    },
    trilhaAtual: 1,
    licaoAtual: null
};

// ========== INICIALIZAÇÃO ==========
function init() {
    carregarDados();
    atualizarStreak();
    renderizarTudo();
    configurarEventos();
    salvarDados();
}

// ========== LOCALSTORAGE ==========
function carregarDados() {
    const dadosSalvos = localStorage.getItem('googleAIMastery');
    if (dadosSalvos) {
        try {
            const dados = JSON.parse(dadosSalvos);
            state = { ...state, ...dados };
        } catch (e) {
            console.error('Erro ao carregar dados:', e);
        }
    }

    // Inicializar status das automações se não existir
    if (Object.keys(state.progresso.automacoesStatus).length === 0) {
        AUTOMACOES.forEach(a => {
            state.progresso.automacoesStatus[a.id] = a.status;
        });
    }
}

function salvarDados() {
    try {
        localStorage.setItem('googleAIMastery', JSON.stringify(state));
    } catch (e) {
        console.error('Erro ao salvar dados:', e);
    }
}

// ========== STREAK ==========
function atualizarStreak() {
    const hoje = new Date().toDateString();
    const ontem = new Date(Date.now() - 86400000).toDateString();

    if (state.user.ultimaVisita === hoje) {
        return;
    } else if (state.user.ultimaVisita === ontem) {
        state.user.streak++;
    } else if (state.user.ultimaVisita !== null) {
        state.user.streak = 1;
    } else {
        state.user.streak = 1;
    }

    state.user.ultimaVisita = hoje;
    salvarDados();
}

// ========== XP E NÍVEIS ==========
function ganharXP(quantidade) {
    state.user.xp += quantidade;
    atualizarNivel();
    verificarBadges();
    salvarDados();
    atualizarUI();
    mostrarNotificacao(`+${quantidade} XP ganhos!`, 'success');
}

function atualizarNivel() {
    for (let i = NIVEIS.length - 1; i >= 0; i--) {
        if (state.user.xp >= NIVEIS[i].xpMin) {
            state.user.nivel = NIVEIS[i].nivel;
            state.user.nomeNivel = NIVEIS[i].nome;
            break;
        }
    }
}

function calcularProgressoNivel() {
    const nivelAtual = NIVEIS.find(n => n.nivel === state.user.nivel);
    const proximoNivel = NIVEIS.find(n => n.nivel === state.user.nivel + 1);

    if (!proximoNivel) return 100;

    const xpNoNivel = state.user.xp - nivelAtual.xpMin;
    const xpNecessario = proximoNivel.xpMin - nivelAtual.xpMin;

    return Math.round((xpNoNivel / xpNecessario) * 100);
}

// ========== LIÇÕES ==========
function completarLicao(licaoId) {
    if (state.progresso.licoesCompletas.includes(licaoId)) {
        mostrarNotificacao('Lição já completada!', 'info');
        return;
    }

    const licao = LICOES.find(l => l.id === licaoId);
    if (!licao) return;

    state.progresso.licoesCompletas.push(licaoId);
    ganharXP(licao.xp);

    // Bonus por completar quiz
    if (state.progresso.quizzesCompletos.includes(licaoId)) {
        ganharXP(5); // Bonus de quiz
    }

    fecharModal();
    renderizarLicoes();
}

function abrirLicao(licaoId) {
    const licao = LICOES.find(l => l.id === licaoId);
    if (!licao) return;

    state.licaoAtual = licao;

    // Preencher modal
    document.getElementById('modal-title').textContent = licao.nome;
    document.getElementById('modal-trail').textContent = `Trilha ${licao.trilhaId} - ${TRILHAS.find(t => t.id === licao.trilhaId).nome}`;
    document.getElementById('modal-concept').innerHTML = `<p>${licao.conceito}</p>`;
    document.getElementById('modal-example').innerHTML = `<p>${licao.exemplo}</p>`;
    document.getElementById('modal-xp').textContent = `+${licao.xp} XP`;

    // Renderizar quiz
    renderizarQuiz(licao);

    // Botão de completar
    const btnCompletar = document.getElementById('complete-lesson');
    btnCompletar.disabled = !state.progresso.quizzesCompletos.includes(licaoId);

    if (state.progresso.licoesCompletas.includes(licaoId)) {
        btnCompletar.textContent = '✅ Já Completada';
        btnCompletar.disabled = true;
    } else {
        btnCompletar.textContent = '✅ Completar Lição';
    }

    // Mostrar modal
    document.getElementById('lesson-modal').classList.add('active');
}

function fecharModal() {
    document.getElementById('lesson-modal').classList.remove('active');
    state.licaoAtual = null;
}

// ========== QUIZ ==========
function renderizarQuiz(licao) {
    const container = document.getElementById('quiz-options');
    const questionEl = document.getElementById('quiz-question');
    const feedbackEl = document.getElementById('quiz-feedback');

    questionEl.textContent = licao.quiz.pergunta;
    feedbackEl.classList.remove('show', 'success', 'error');

    container.innerHTML = licao.quiz.opcoes.map((opcao, index) => `
        <div class="quiz-option" data-index="${index}">
            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
            <span>${opcao}</span>
        </div>
    `).join('');

    // Adicionar eventos de clique
    container.querySelectorAll('.quiz-option').forEach(option => {
        option.addEventListener('click', () => selecionarOpcao(option, licao));
    });
}

function selecionarOpcao(opcaoEl, licao) {
    const container = document.getElementById('quiz-options');
    const feedbackEl = document.getElementById('quiz-feedback');
    const index = parseInt(opcaoEl.dataset.index);

    // Desabilitar todas as opções
    container.querySelectorAll('.quiz-option').forEach(opt => {
        opt.style.pointerEvents = 'none';
    });

    // Marcar resposta
    if (index === licao.quiz.correta) {
        opcaoEl.classList.add('correct');
        feedbackEl.textContent = `✅ Correto! ${licao.quiz.feedback}`;
        feedbackEl.classList.add('show', 'success');

        if (!state.progresso.quizzesCompletos.includes(licao.id)) {
            state.progresso.quizzesCompletos.push(licao.id);
            salvarDados();
        }

        // Habilitar botão de completar
        document.getElementById('complete-lesson').disabled = state.progresso.licoesCompletas.includes(licao.id);
    } else {
        opcaoEl.classList.add('incorrect');
        // Mostrar resposta correta
        container.querySelectorAll('.quiz-option')[licao.quiz.correta].classList.add('correct');
        feedbackEl.textContent = `❌ Incorreto. ${licao.quiz.feedback}`;
        feedbackEl.classList.add('show', 'error');
    }
}

// ========== BADGES ==========
function verificarBadges() {
    BADGES.forEach(badge => {
        if (state.progresso.badgesDesbloqueados.includes(badge.id)) return;

        let desbloqueado = false;

        switch (badge.requisito.tipo) {
            case 'licoes_trilha':
                const licoesNaTrilha = LICOES.filter(l => l.trilhaId === badge.requisito.trilhaId);
                const completasNaTrilha = licoesNaTrilha.filter(l =>
                    state.progresso.licoesCompletas.includes(l.id)
                ).length;
                desbloqueado = completasNaTrilha >= badge.requisito.quantidade;
                break;

            case 'trilha_completa':
                const todasLicoesTrilha = LICOES.filter(l => l.trilhaId === badge.requisito.trilhaId);
                desbloqueado = todasLicoesTrilha.every(l =>
                    state.progresso.licoesCompletas.includes(l.id)
                );
                break;

            case 'licao_especifica':
                desbloqueado = state.progresso.licoesCompletas.includes(badge.requisito.licaoId);
                break;

            case 'todas_trilhas':
                desbloqueado = TRILHAS.every(trilha => {
                    const licoesTrilha = LICOES.filter(l => l.trilhaId === trilha.id);
                    return licoesTrilha.every(l => state.progresso.licoesCompletas.includes(l.id));
                });
                break;

            case 'licoes_semana':
                // Simplificado: apenas conta total
                desbloqueado = state.progresso.licoesCompletas.length >= badge.requisito.quantidade;
                break;
        }

        if (desbloqueado) {
            state.progresso.badgesDesbloqueados.push(badge.id);
            state.user.xp += badge.xp;
            mostrarNotificacao(`🎖️ Badge desbloqueado: ${badge.nome}! +${badge.xp} XP`, 'success');
        }
    });
}

// ========== AUTOMAÇÕES ==========
function toggleAutomacao(automacaoId) {
    const statusAtual = state.progresso.automacoesStatus[automacaoId];
    let novoStatus;

    switch (statusAtual) {
        case 'planned':
            novoStatus = 'in_progress';
            break;
        case 'in_progress':
            novoStatus = 'done';
            ganharXP(100); // Bonus por implementar automação
            mostrarNotificacao('🎉 Automação implementada! +100 XP', 'success');
            break;
        case 'done':
            novoStatus = 'planned';
            break;
        default:
            novoStatus = 'planned';
    }

    state.progresso.automacoesStatus[automacaoId] = novoStatus;
    salvarDados();
    renderizarAutomacoes();
}

function calcularTempoEconomizado() {
    let totalHoras = 0;

    AUTOMACOES.forEach(a => {
        if (state.progresso.automacoesStatus[a.id] === 'done') {
            const match = a.tempoEconomizado.match(/(\d+)h?\/?(\w+)?/);
            if (match) {
                const horas = parseInt(match[1]);
                const periodo = match[2] || 'dia';

                if (periodo === 'dia') {
                    totalHoras += horas * 5; // 5 dias por semana
                } else {
                    totalHoras += horas;
                }
            }
        }
    });

    return totalHoras;
}

// ========== RENDERIZAÇÃO ==========
function renderizarTudo() {
    atualizarUI();
    renderizarTrilhas();
    renderizarLicoes();
    renderizarDashboard();
    renderizarBadges();
    renderizarRanking();
    renderizarAutomacoes();
    renderizarRubricas();
    renderizarQuizzesSeparados();
}

function atualizarUI() {
    // Header
    document.getElementById('header-xp').textContent = `${state.user.xp} XP`;
    document.getElementById('header-level').textContent = `Nível ${state.user.nivel}`;
    document.getElementById('header-streak').textContent = `${state.user.streak} dias`;

    // Sidebar
    document.getElementById('user-name').textContent = state.user.nome;
    document.getElementById('user-level-text').textContent = state.user.nomeNivel;
    document.getElementById('sidebar-xp').textContent = state.user.xp;
    document.getElementById('sidebar-level').textContent = state.user.nivel;
    document.getElementById('streak-days').textContent = `${state.user.streak} dias`;

    // Config
    document.getElementById('config-name').value = state.user.nome;
}

function renderizarTrilhas() {
    const container = document.getElementById('trail-list');

    container.innerHTML = TRILHAS.map(trilha => {
        const licoesTrilha = LICOES.filter(l => l.trilhaId === trilha.id);
        const completasTrilha = licoesTrilha.filter(l =>
            state.progresso.licoesCompletas.includes(l.id)
        ).length;
        const progresso = Math.round((completasTrilha / licoesTrilha.length) * 100);

        return `
            <div class="trail-item ${state.trilhaAtual === trilha.id ? 'active' : ''}"
                 onclick="selecionarTrilha(${trilha.id})"
                 style="--trail-color: ${trilha.cor}">
                <div class="trail-icon" style="background: ${trilha.cor}20; color: ${trilha.cor}">
                    ${trilha.icone}
                </div>
                <div class="trail-info">
                    <div class="trail-name">${trilha.nome}</div>
                    <div class="progress-bar trail-progress-bar">
                        <div class="progress-fill trail-progress-fill" style="width: ${progresso}%; background: ${trilha.cor}"></div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function selecionarTrilha(trilhaId) {
    state.trilhaAtual = trilhaId;
    renderizarTrilhas();
    renderizarLicoes();
    mostrarSecao('aulas');
}

function renderizarLicoes() {
    const container = document.getElementById('lessons-container');
    const licoesTrilha = LICOES.filter(l => l.trilhaId === state.trilhaAtual);
    const trilha = TRILHAS.find(t => t.id === state.trilhaAtual);

    container.innerHTML = `
        <div class="card" style="border-left: 4px solid ${trilha.cor}">
            <h3 style="color: ${trilha.cor}">${trilha.icone} ${trilha.nome}</h3>
            <p style="color: var(--gray-600); margin-top: 8px">
                ${licoesTrilha.filter(l => state.progresso.licoesCompletas.includes(l.id)).length} de ${licoesTrilha.length} lições completadas
            </p>
        </div>
        ${licoesTrilha.map((licao, index) => {
            const completa = state.progresso.licoesCompletas.includes(licao.id);
            const dificuldadeNum = licao.dificuldade === 'easy' ? 1 : licao.dificuldade === 'medium' ? 2 : 3;

            return `
                <div class="lesson-card ${completa ? 'completed' : ''}" onclick="abrirLicao('${licao.id}')">
                    <div class="lesson-number" style="background: ${completa ? 'var(--success)' : trilha.cor}">
                        ${completa ? '✓' : index + 1}
                    </div>
                    <div class="lesson-info">
                        <div class="lesson-title">${licao.nome}</div>
                        <div class="lesson-meta">
                            <span>⏱️ ${licao.tempo}</span>
                            <span class="difficulty-dots">
                                ${Array(3).fill().map((_, i) =>
                                    `<span class="difficulty-dot ${i < dificuldadeNum ? 'filled' : ''}"></span>`
                                ).join('')}
                            </span>
                        </div>
                    </div>
                    <div class="lesson-xp">+${licao.xp} XP</div>
                </div>
            `;
        }).join('')}
    `;
}

function renderizarDashboard() {
    const container = document.getElementById('dashboard-stats');
    const totalLicoes = LICOES.length;
    const licoesCompletas = state.progresso.licoesCompletas.length;
    const progressoGeral = Math.round((licoesCompletas / totalLicoes) * 100);

    container.innerHTML = `
        <div class="stat-card">
            <div class="stat-icon">⭐</div>
            <div class="stat-content">
                <h3>XP Total</h3>
                <div class="value">${state.user.xp}</div>
            </div>
        </div>
        <div class="stat-card accent">
            <div class="stat-icon">🎯</div>
            <div class="stat-content">
                <h3>Nível Atual</h3>
                <div class="value">${state.user.nivel}</div>
            </div>
        </div>
        <div class="stat-card success">
            <div class="stat-icon">📚</div>
            <div class="stat-content">
                <h3>Lições Completadas</h3>
                <div class="value">${licoesCompletas}/${totalLicoes}</div>
            </div>
        </div>
        <div class="stat-card warning">
            <div class="stat-icon">🎖️</div>
            <div class="stat-content">
                <h3>Badges</h3>
                <div class="value">${state.progresso.badgesDesbloqueados.length}/${BADGES.length}</div>
            </div>
        </div>
    `;

    // Progresso geral
    document.getElementById('progress-percent').textContent = `${progressoGeral}%`;
    document.getElementById('progress-fill').style.width = `${progressoGeral}%`;

    // Próxima lição
    const proximaLicao = LICOES.find(l => !state.progresso.licoesCompletas.includes(l.id));
    const nextLessonContainer = document.getElementById('next-lesson');

    if (proximaLicao) {
        const trilha = TRILHAS.find(t => t.id === proximaLicao.trilhaId);
        nextLessonContainer.innerHTML = `
            <div class="lesson-card" onclick="abrirLicao('${proximaLicao.id}')" style="margin: 0">
                <div class="lesson-number" style="background: ${trilha.cor}">
                    ${trilha.icone}
                </div>
                <div class="lesson-info">
                    <div class="lesson-title">${proximaLicao.nome}</div>
                    <div class="lesson-meta">
                        <span>${trilha.nome}</span>
                        <span>⏱️ ${proximaLicao.tempo}</span>
                    </div>
                </div>
                <div class="lesson-xp">+${proximaLicao.xp} XP</div>
            </div>
        `;
    } else {
        nextLessonContainer.innerHTML = `
            <p style="color: var(--success); font-weight: 600">🎉 Parabéns! Todas as lições foram completadas!</p>
        `;
    }

    // Badges recentes
    const recentBadges = document.getElementById('recent-badges');
    const badgesDesbloqueados = BADGES.filter(b => state.progresso.badgesDesbloqueados.includes(b.id));

    if (badgesDesbloqueados.length > 0) {
        recentBadges.innerHTML = `
            <div style="display: flex; gap: 16px; flex-wrap: wrap">
                ${badgesDesbloqueados.slice(-3).map(badge => `
                    <div style="display: flex; align-items: center; gap: 8px; background: var(--gray-50); padding: 12px 16px; border-radius: var(--radius-sm)">
                        <span style="font-size: 1.5rem">${badge.icone}</span>
                        <span style="font-weight: 600">${badge.nome}</span>
                    </div>
                `).join('')}
            </div>
        `;
    } else {
        recentBadges.innerHTML = `
            <p style="color: var(--gray-600)">Complete lições para desbloquear badges!</p>
        `;
    }
}

function renderizarBadges() {
    const container = document.getElementById('badges-grid');

    container.innerHTML = BADGES.map(badge => {
        const desbloqueado = state.progresso.badgesDesbloqueados.includes(badge.id);
        let progresso = 0;
        let progressoTexto = '';

        // Calcular progresso
        switch (badge.requisito.tipo) {
            case 'licoes_trilha':
                const licoesTrilha = LICOES.filter(l => l.trilhaId === badge.requisito.trilhaId);
                const completasTrilha = licoesTrilha.filter(l =>
                    state.progresso.licoesCompletas.includes(l.id)
                ).length;
                progresso = Math.round((completasTrilha / badge.requisito.quantidade) * 100);
                progressoTexto = `${completasTrilha}/${badge.requisito.quantidade} lições`;
                break;

            case 'trilha_completa':
                const todas = LICOES.filter(l => l.trilhaId === badge.requisito.trilhaId);
                const completas = todas.filter(l => state.progresso.licoesCompletas.includes(l.id)).length;
                progresso = Math.round((completas / todas.length) * 100);
                progressoTexto = `${completas}/${todas.length} lições`;
                break;

            case 'licao_especifica':
                progresso = state.progresso.licoesCompletas.includes(badge.requisito.licaoId) ? 100 : 0;
                progressoTexto = progresso === 100 ? 'Completo' : 'Pendente';
                break;

            case 'todas_trilhas':
                const totalCompletas = state.progresso.licoesCompletas.length;
                progresso = Math.round((totalCompletas / LICOES.length) * 100);
                progressoTexto = `${totalCompletas}/${LICOES.length} lições`;
                break;

            case 'licoes_semana':
                const qtd = state.progresso.licoesCompletas.length;
                progresso = Math.round((qtd / badge.requisito.quantidade) * 100);
                progressoTexto = `${qtd}/${badge.requisito.quantidade} lições`;
                break;
        }

        return `
            <div class="badge-card ${desbloqueado ? 'unlocked' : 'locked'}">
                <div class="badge-icon">${badge.icone}</div>
                <div class="badge-name">${badge.nome}</div>
                <div class="badge-description">${badge.descricao}</div>
                <div class="badge-xp">+${badge.xp} XP</div>
                ${!desbloqueado ? `
                    <div class="badge-progress">
                        <div class="badge-progress-text">${progressoTexto}</div>
                        <div class="progress-bar trail-progress-bar">
                            <div class="progress-fill trail-progress-fill" style="width: ${Math.min(progresso, 100)}%"></div>
                        </div>
                    </div>
                ` : `
                    <div style="margin-top: 12px; color: var(--success); font-weight: 600">✅ Desbloqueado!</div>
                `}
            </div>
        `;
    }).join('');
}

function renderizarRanking() {
    const container = document.getElementById('ranking-body');

    // Adicionar usuário atual ao ranking
    const rankingCompleto = [
        ...RANKING_SIMULADO,
        {
            nome: state.user.nome,
            xp: state.user.xp,
            nivel: state.user.nivel,
            badges: state.progresso.badgesDesbloqueados.length,
            isCurrentUser: true
        }
    ].sort((a, b) => b.xp - a.xp);

    container.innerHTML = rankingCompleto.map((user, index) => {
        const posicao = index + 1;
        let posicaoClass = '';
        if (posicao === 1) posicaoClass = 'gold';
        else if (posicao === 2) posicaoClass = 'silver';
        else if (posicao === 3) posicaoClass = 'bronze';

        return `
            <tr class="${user.isCurrentUser ? 'current-user' : ''}">
                <td>
                    <div class="rank-position ${posicaoClass}">${posicao}</div>
                </td>
                <td>
                    ${user.isCurrentUser ? '👤 ' : ''}${user.nome}
                    ${user.isCurrentUser ? ' (Você)' : ''}
                </td>
                <td><span style="background: var(--accent); color: white; padding: 4px 10px; border-radius: 12px; font-weight: 600">${user.xp} XP</span></td>
                <td>Nível ${user.nivel}</td>
                <td>${user.badges} 🎖️</td>
            </tr>
        `;
    }).join('');
}

function renderizarAutomacoes() {
    const container = document.getElementById('automacoes-container');
    const tempoTotal = calcularTempoEconomizado();

    document.getElementById('time-saved').textContent = `${tempoTotal}h/semana`;

    container.innerHTML = AUTOMACOES.map(automacao => {
        const status = state.progresso.automacoesStatus[automacao.id] || 'planned';
        const trilha = TRILHAS.find(t => t.id === automacao.trilhaRelacionada);

        return `
            <div class="automation-card ${status}">
                <div class="automation-checkbox ${status === 'done' ? 'checked' : ''}"
                     onclick="toggleAutomacao('${automacao.id}')">
                    ${status === 'done' ? '✓' : status === 'in_progress' ? '⏳' : ''}
                </div>
                <div class="automation-info">
                    <div class="automation-name">${automacao.nome}</div>
                    <div class="automation-meta">
                        <span>⏱️ ${automacao.tempoEconomizado}</span>
                        <span style="color: ${trilha.cor}">${trilha.icone} ${trilha.nome}</span>
                    </div>
                </div>
                <div class="automation-status ${status}">
                    ${status === 'planned' ? 'Planejado' : status === 'in_progress' ? 'Em Progresso' : 'Concluído'}
                </div>
            </div>
        `;
    }).join('');
}

function renderizarRubricas() {
    const container = document.getElementById('rubricas-container');

    container.innerHTML = RUBRICAS.map(rubrica => {
        const trilha = TRILHAS.find(t => t.id === rubrica.trilhaId);
        const totalPontos = rubrica.criterios.reduce((sum, c) => sum + c.maxPontos, 0);

        return `
            <div class="rubric-card">
                <div class="rubric-header">
                    <div>
                        <h3 style="color: ${trilha.cor}">${trilha.icone} ${rubrica.nome}</h3>
                        <p style="color: var(--gray-600); margin-top: 4px">Trilha ${rubrica.trilhaId}</p>
                    </div>
                    <div style="font-size: 1.2rem; font-weight: 700; color: var(--primary)">
                        Total: ${totalPontos} pontos
                    </div>
                </div>
                <div class="rubric-criteria">
                    ${rubrica.criterios.map(criterio => `
                        <div class="criteria-row">
                            <div class="criteria-name">${criterio.nome}</div>
                            <div style="flex: 2; color: var(--gray-600); font-size: 0.9rem">${criterio.descricao}</div>
                            <div style="font-weight: 700; color: var(--primary)">${criterio.maxPontos}pts</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }).join('');
}

function renderizarQuizzesSeparados() {
    const container = document.getElementById('quizzes-container');

    // Agrupar por trilha
    const licoesPorTrilha = TRILHAS.map(trilha => ({
        trilha,
        licoes: LICOES.filter(l => l.trilhaId === trilha.id)
    }));

    container.innerHTML = licoesPorTrilha.map(({ trilha, licoes }) => `
        <div class="card" style="border-left: 4px solid ${trilha.cor}">
            <h3 style="color: ${trilha.cor}; margin-bottom: 16px">${trilha.icone} ${trilha.nome}</h3>
            <div style="display: flex; flex-direction: column; gap: 8px">
                ${licoes.map(licao => {
                    const completo = state.progresso.quizzesCompletos.includes(licao.id);
                    return `
                        <div style="display: flex; align-items: center; gap: 12px; padding: 12px; background: var(--gray-50); border-radius: var(--radius-sm); cursor: pointer"
                             onclick="abrirLicao('${licao.id}')">
                            <span style="color: ${completo ? 'var(--success)' : 'var(--gray-400)'}">${completo ? '✅' : '⬜'}</span>
                            <span style="flex: 1">${licao.nome}</span>
                            <span style="color: var(--gray-500); font-size: 0.85rem">+${licao.xp} XP</span>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `).join('');
}

// ========== NAVEGAÇÃO ==========
function mostrarSecao(secaoId) {
    // Esconder todas as seções
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

    // Mostrar seção selecionada
    const secao = document.getElementById(`section-${secaoId}`);
    if (secao) {
        secao.classList.add('active');
    }

    // Atualizar tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.section === secaoId) {
            tab.classList.add('active');
        }
    });
}

// ========== CONFIGURAÇÕES ==========
function salvarPerfil() {
    const nome = document.getElementById('config-name').value.trim();
    if (nome) {
        state.user.nome = nome;
        salvarDados();
        atualizarUI();
        mostrarNotificacao('Perfil salvo com sucesso!', 'success');
    }
}

function exportarDados() {
    const dados = JSON.stringify(state, null, 2);
    const blob = new Blob([dados], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'google_ai_mastery_backup.json';
    a.click();
    URL.revokeObjectURL(url);
    mostrarNotificacao('Dados exportados com sucesso!', 'success');
}

function resetarProgresso() {
    if (confirm('Tem certeza que deseja resetar todo o progresso? Esta ação não pode ser desfeita.')) {
        localStorage.removeItem('googleAIMastery');
        state = {
            user: {
                nome: "Usuário",
                xp: 0,
                nivel: 1,
                nomeNivel: "Iniciante",
                streak: 0,
                ultimaVisita: null
            },
            progresso: {
                licoesCompletas: [],
                quizzesCompletos: [],
                badgesDesbloqueados: [],
                automacoesStatus: {}
            },
            trilhaAtual: 1,
            licaoAtual: null
        };

        AUTOMACOES.forEach(a => {
            state.progresso.automacoesStatus[a.id] = 'planned';
        });

        salvarDados();
        renderizarTudo();
        mostrarNotificacao('Progresso resetado!', 'info');
    }
}

// ========== NOTIFICAÇÕES ==========
function mostrarNotificacao(mensagem, tipo = 'info') {
    const notification = document.getElementById('notification');
    const icon = document.getElementById('notification-icon');
    const msg = document.getElementById('notification-message');

    notification.className = `notification ${tipo}`;
    icon.textContent = tipo === 'success' ? '✅' : tipo === 'error' ? '❌' : 'ℹ️';
    msg.textContent = mensagem;

    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// ========== EVENTOS ==========
function configurarEventos() {
    // Navegação por tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            mostrarSecao(tab.dataset.section);
        });
    });

    // Fechar modal
    document.getElementById('modal-close').addEventListener('click', fecharModal);
    document.getElementById('lesson-modal').addEventListener('click', (e) => {
        if (e.target.id === 'lesson-modal') {
            fecharModal();
        }
    });

    // Completar lição
    document.getElementById('complete-lesson').addEventListener('click', () => {
        if (state.licaoAtual) {
            completarLicao(state.licaoAtual.id);
        }
    });

    // Configurações
    document.getElementById('save-profile').addEventListener('click', salvarPerfil);
    document.getElementById('export-data').addEventListener('click', exportarDados);
    document.getElementById('reset-progress').addEventListener('click', resetarProgresso);

    // Tecla Escape para fechar modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            fecharModal();
        }
    });
}

// ========== INICIAR APP ==========
document.addEventListener('DOMContentLoaded', init);
