import { cn } from "@/lib/utils";

interface FormHeaderProps {
  title: string;
  description: string;
  className?: string;
  emoji?: string;
}

export function FormHeader({ title, description, className, emoji }: FormHeaderProps) {
  return (
    <header data-slot="form-header" className={cn(className, "flex items-center flex-row gap-4")}>
      <span className="text-4xl text-muted-foreground">{emoji}</span>
      <div className="flex flex-col">        
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </header>
  );
}
