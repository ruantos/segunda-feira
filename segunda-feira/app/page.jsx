import Contador from "@/components/contador";

 function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-start pt-8 bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-3xl font-bold mb-10">Número aleatório: </h1>
      <Contador/>
    </div>
  );
}

export default Home;
