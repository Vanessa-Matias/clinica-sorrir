/**
 * UI: Stars
 * ---------------------------------------------------------------------------
 * Renderiza uma sequencia de estrelas preenchidas (avaliacao).
 * Componente pequeno e reutilizado na Hero e nos Depoimentos.
 */
import { Star } from "lucide-react";
import { palette } from "@/config/theme";

interface StarsProps {
  count?: number;
  size?: number;
}

export function Stars({ count = 5, size = 16 }: StarsProps) {
  return (
    <div className="flex" aria-label={`${count} de 5 estrelas`}>
      {Array.from({ length: count }).map((_, i) => (
        // Estrelas douradas/amarelas (cor "gold" definida em theme.ts).
        <Star key={i} size={size} fill={palette.gold} color={palette.gold} />
      ))}
    </div>
  );
}
