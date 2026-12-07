import { ToolsNav } from "@/features/herramientas/ToolsNav";
import { ToolsProviders } from "@/features/herramientas/ToolsProviders";

export default function HerramientasLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ToolsProviders>
      <main
        id="main-content"
        className="min-h-[70vh]"
        style={{ paddingTop: "calc(var(--header-height) + 1.5rem)" }}
      >
        <ToolsNav />
        {children}
      </main>
    </ToolsProviders>
  );
}
