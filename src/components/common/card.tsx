
import type { HTMLAttributes } from "react";
import "./Card.css";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

function Card({ children, className = "", ...props }: CardProps) {
  return (
    <div className={`tripora-card ${className}`} {...props}>
      {children}
    </div>
  );
}

export default Card;
