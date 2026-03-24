import { cn } from "@/lib/utils";

interface ContainerProps {
  narrow?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Container({ narrow = false, children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 md:px-10 lg:px-12",
        narrow ? "max-w-[800px]" : "max-w-[1200px]",
        className
      )}
    >
      {children}
    </div>
  );
}
