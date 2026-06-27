/**
 * UI: Modal
 * ---------------------------------------------------------------------------
 * Janela flutuante (dialog) que abre POR CIMA da pagina, escurecendo o fundo.
 * Reutilizavel: recebe um titulo e qualquer conteudo (children).
 *
 * Fecha de 3 formas: clicando fora (no fundo escuro), apertando ESC, ou no "X".
 * Enquanto aberto, trava a rolagem do fundo para o foco ficar no conteudo.
 */
import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
  /** Controla se o modal esta visivel. */
  open: boolean;
  /** Funcao chamada quando o usuario pede para fechar. */
  onClose: () => void;
  /** Titulo exibido no topo do modal. */
  title?: string;
  children: ReactNode;
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  // Fecha com a tecla ESC e trava a rolagem do fundo enquanto aberto.
  useEffect(() => {
    if (!open) return;
    const aoApertarTecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", aoApertarTecla);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", aoApertarTecla);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    // Fundo escuro: clicar nele fecha o modal. z-[60] fica acima de tudo.
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Painel central. stopPropagation impede que clicar DENTRO feche o modal. */}
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecalho: titulo + botao de fechar */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <h3 className="text-base font-semibold text-graphite">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="text-gray-500 transition-colors hover:text-brand"
          >
            <X size={22} />
          </button>
        </div>

        {/* Conteudo livre */}
        <div>{children}</div>
      </div>
    </div>
  );
}
