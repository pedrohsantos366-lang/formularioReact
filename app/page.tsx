export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-10 bg-[linear-gradient(135deg,#081021_0%,#0b0f25_50%,#050814_100%)]">
      <form className="w-full max-w-2xl rounded-3xl border border-cyan-900/40 bg-[#0c122dcc] p-6 shadow-2xl backdrop-blur-lg">

        <fieldset className="mb-6 rounded-2xl border border-cyan-800/30 bg-[#080e2325] p-5">
          <legend className="rounded-full border border-green-400 px-4 py-1 text-xs font-bold uppercase tracking-[3px] text-green-400 shadow-[0_0_10px_rgba(72,236,111,.7)]">
            Dados Pessoais
          </legend>

          <label htmlFor="nome" className="mt-4 mb-2 block text-sm text-white">
            Nome
          </label>

          <input
            id="nome"
            type="text"
            className="w-full rounded-lg border border-cyan-800/30 bg-[#050b22] p-3 text-white outline-none transition focus:border-green-400 focus:shadow-[0_0_8px_rgba(72,236,111,.6)]"
          />

          <label htmlFor="endereco" className="mt-4 mb-2 block text-sm text-white">
            Endereço
          </label>

          <input
            id="endereco"
            type="text"
            className="w-full rounded-lg border border-cyan-800/30 bg-[#050b22] p-3 text-white outline-none transition focus:border-green-400 focus:shadow-[0_0_8px_rgba(72,236,111,.6)]"
          />

          <label htmlFor="cidade" className="mt-4 mb-2 block text-sm text-white">
            Cidade
          </label>

          <input
            id="cidade"
            type="text"
            className="w-full rounded-lg border border-cyan-800/30 bg-[#050b22] p-3 text-white outline-none transition focus:border-green-400 focus:shadow-[0_0_8px_rgba(72,236,111,.6)]"
          />

          <label htmlFor="estado" className="mt-4 mb-2 block text-sm text-white">
            Estado
          </label>

          <select
            id="estado"
            className="w-full rounded-lg border border-cyan-800/30 bg-[#050b22] p-3 text-white outline-none transition focus:border-green-400 focus:shadow-[0_0_8px_rgba(72,236,111,.6)]"
          >
            <option>Rio de Janeiro</option>
            <option>São Paulo</option>
            <option>Minas Gerais</option>
            <option>Bahia</option>
          </select>
        </fieldset>

        <fieldset className="mb-6 rounded-2xl border border-cyan-800/30 bg-[#080e2325] p-5">
          <legend className="rounded-full border border-green-400 px-4 py-1 text-xs font-bold uppercase tracking-[3px] text-green-400 shadow-[0_0_10px_rgba(72,236,111,.7)]">
            Dados Profissionais
          </legend>

          <label htmlFor="cargo" className="mt-4 mb-2 block text-sm text-white">
            Natureza do Cargo
          </label>

          <select
            id="cargo"
            className="w-full rounded-lg border border-cyan-800/30 bg-[#050b22] p-3 text-white outline-none transition focus:border-green-400 focus:shadow-[0_0_8px_rgba(72,236,111,.6)]"
          >
            <option>Gerência</option>
            <option>Financeiro</option>
            <option>Recepção</option>
            <option>Administrativo</option>
            <option>Jurídico</option>
          </select>

          <p className="mt-5 mb-3 font-bold text-white">
            Área de Interesse
          </p>

          {[
            "Computação",
            "Biologia",
            "Meio Ambiente",
            "Engenharia",
            "História",
          ].map((item: string) => (
            <div key={item} className="mb-2 flex items-center gap-3">
              <input
                id={item}
                type="checkbox"
                className="h-4 w-4 accent-green-400"
              />

              <label htmlFor={item} className="text-sm text-gray-300">
                {item}
              </label>
            </div>
          ))}

          <label htmlFor="bio" className="mt-5 mb-2 block text-sm text-white">
            Mini Currículo
          </label>

          <textarea
            id="bio"
            rows={5}
            className="w-full resize-y rounded-lg border border-cyan-800/30 bg-[#050b22] p-3 text-white outline-none transition focus:border-green-400 focus:shadow-[0_0_8px_rgba(72,236,111,.6)]"
          />
        </fieldset>

        <div className="flex gap-4">
          <button
            type="submit"
            className="rounded-full bg-gradient-to-r from-green-400 to-emerald-400 px-8 py-3 font-bold text-black shadow-lg shadow-green-400/40 transition hover:-translate-y-1"
          >
            Enviar
          </button>

          <button
            type="reset"
            className="rounded-full border-2 border-cyan-400 px-8 py-3 font-bold text-cyan-400 transition hover:bg-cyan-400 hover:text-black"
          >
            Limpar
          </button>
        </div>

      </form>
    </main>
  );
}