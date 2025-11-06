import React from 'react';

export default function App() {
  return (
    <main className="bg-slate-50 text-slate-900 min-h-screen flex flex-col justify-center items-center p-8">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">Lucas Meneghesso</h1>
        <p className="text-slate-600 mt-2">Advogado – OAB/BA nº 74.367</p>
        <p className="text-slate-600">Especialista em Direito Tributário e Transação Tributária</p>
      </header>

      <section className="max-w-3xl text-center">
        <h2 className="text-2xl font-semibold mb-4">Regularize seus débitos fiscais com segurança</h2>
        <p className="text-slate-700 mb-6 leading-relaxed">
          Atuação estratégica em transação tributária (Lei nº 13.988/2020 e Portaria PGFN nº 6.757/2022),
          negociação de débitos e adesão a programas de regularização fiscal. Atendimento a empresas que
          buscam segurança jurídica e previsibilidade na relação com o Fisco.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://wa.me/5512996480455" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-xl bg-slate-900 text-white font-medium hover:opacity-90">Fale agora pelo WhatsApp</a>
          <a href="#contato" className="px-6 py-3 rounded-xl border border-slate-900 text-slate-900 font-medium hover:bg-slate-100">Agende sua consulta</a>
        </div>
      </section>

      <section id="contato" className="mt-16 w-full max-w-2xl bg-white p-8 rounded-2xl shadow">
        <h3 className="text-xl font-semibold mb-4 text-center">Entre em contato</h3>
        <form action="https://formspree.io/f/xanlrpoj" method="POST" className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Nome</label>
            <input type="text" name="nome" required className="mt-1 w-full rounded-lg border border-slate-300 p-2 focus:ring-2 focus:ring-slate-900" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">E-mail</label>
            <input type="email" name="email" required className="mt-1 w-full rounded-lg border border-slate-300 p-2 focus:ring-2 focus:ring-slate-900" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Mensagem</label>
            <textarea name="mensagem" rows="5" required className="mt-1 w-full rounded-lg border border-slate-300 p-2 focus:ring-2 focus:ring-slate-900" placeholder="Descreva brevemente sua necessidade"></textarea>
          </div>
          <button type="submit" className="w-full py-3 bg-slate-900 text-white rounded-xl hover:opacity-90">Enviar mensagem</button>
        </form>
      </section>

      <footer className="mt-10 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} Lucas Meneghesso – OAB/BA nº 74.367. Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}
