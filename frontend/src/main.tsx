import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

/**
 * Ponto de entrada do React.
 *
 * document.getElementById('root'): seleciona o <div id="root"> do index.html
 * ReactDOM.createRoot(): conecta o React a esse elemento
 * .render(): renderiza o componente App (e toda a árvore abaixo) dentro do div
 *
 * React.StrictMode: modo estrito — em desenvolvimento, ativa verificações extras:
 *   - Detecta efeitos colaterais inesperados
 *   - Avisa sobre APIs depreciadas
 *   - Executa alguns hooks duas vezes para detectar problemas
 *   (não afeta o build de produção)
 *
 * O "!" após getElementById garante ao TypeScript que o elemento existe.
 * Se não existir, o app vai quebrar — mas sabemos que o index.html tem o <div id="root">.
 */
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
