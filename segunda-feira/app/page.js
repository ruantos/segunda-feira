import Profile from "@/components/profile";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-start pt-8 bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-3xl font-bold mb-30">Site criado para a disciplina Programação Front-End</h1>
      <Profile />
    </div>
  );
}
