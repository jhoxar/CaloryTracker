import Form from "./components/Form"

function App() {
  
  return (
    <>
      <header className="py-4 bg-lime-700 shadow-sm">
  <div className="max-w-4xl mx-auto flex justify-between items-center px-4">
    <h1 className="text-white text-xl font-semibold tracking-wide">
      Contador de calorías
    </h1>
  </div>
</header>

<section className="bg-lime-500 py-6">
  <div className="max-w-4xl mx-auto px-4">
    <div className="bg-white rounded-2xl shadow p-6">
      <Form />
    </div>
  </div>
</section>

    </>
  )
}

export default App
