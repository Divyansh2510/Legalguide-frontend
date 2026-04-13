import { MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

interface FloatingAIButtonProps {
  onClick: () => void;
}

export function FloatingAIButton({ onClick }: FloatingAIButtonProps) {
  return (
    <Button
      onClick={onClick}
      size="lg"
      className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 z-50 p-0"
      aria-label="Open AI Legal Assistant"
    >
      <MessageCircle size={24} />
    </Button>
  );
}
