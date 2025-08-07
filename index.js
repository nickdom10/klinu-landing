export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-800 px-6 py-10">
      <section className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">KLINU</h1>
        <p className="text-lg mb-8">
          Soluciones urbanas para una ciudad más limpia. Unimos diseño, sostenibilidad y civismo para mejorar la convivencia entre personas y perros.
        </p>
        <a
          href="#contact"
          className="bg-black text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-900"
        >
          Contactar
        </a>
      </section>

      <section className="max-w-4xl mx-auto mt-16 grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold mb-2">¿Qué es K1?</h2>
          <p>
            K1 es nuestro producto estrella: un dispositivo compacto, reutilizable y funcional que permite recoger excrementos y limpiar la orina de los perros en espacios públicos.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-2">Beneficios</h2>
          <ul className="list-disc list-inside text-left">
            <li>Recogida higiénica y rápida</li>
            <li>Aplicación de líquido limpiador integrada</li>
            <li>Reutilizable y ecológico</li>
            <li>Diseño moderno y práctico</li>
          </ul>
        </div>
      </section>

      <section className="max-w-4xl mx-auto mt-16 text-center" id="contact">
        <h2 className="text-2xl font-semibold mb-4">Contacto</h2>
        <p className="mb-2">¿Quieres más información o colaborar con nosotros?</p>
        <p className="mb-6">Escríbenos a <strong>nickdomingo@klinu.es</strong></p>
        <a
          href="mailto:nickdomingo@klinu.es"
          className="inline-block bg-black text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-900"
        >
          Enviar correo
        </a>
      </section>

      <footer className="max-w-4xl mx-auto text-center mt-16 text-sm text-gray-500">
        &copy; {new Date().getFullYear()} KLINU. Todos los derechos reservados.
      </footer>
    </main>
  );
}