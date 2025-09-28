import { Bot } from 'lucide-react'; // Using an icon

export default function Header() {
  return (
    <header className="border-b border-border/40">
      <div className="container mx-auto flex items-center justify-center p-4">
        <h1 className="text-xl font-bold flex items-center gap-2">
          Charit Sharma AI Interviewer
        </h1>
      </div>
    </header>
  );
}