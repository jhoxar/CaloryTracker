import { categories } from "../data/data"
import type { Activity } from "../types"
import { useState} from "react"
import type { ChangeEvent } from "react"




export default function Form() {

    const [activity, setActivity] = useState <Activity>({
        category: 1,
        name: '',
        calories: 0
    })


    const handleChange = (e:ChangeEvent<HTMLSelectElement> | ChangeEvent<HTMLInputElement>)=>{

      const isNumberField = ['category', 'calories'].includes(e.target.id)
      console.log(isNumberField);
      
       setActivity({
        ...activity,
        [e.target.id]: isNumberField? +e.target.value : e.target.value
       })
    }

    const isValidActivity = ()=>{
      const {name, calories} = activity

      return name.trim() !== '' && calories > 0
    }


  return (
    <form className="space-y-6">
  <div>
    <label htmlFor="category" className="block text-lg font-bold text-gray-700 mb-1">
      Categoría
    </label>
    <select
      onChange={handleChange}
      value={activity.category}
      id="category"
      name="category"
      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 text-gray-700 shadow-sm focus:border-lime-500 focus:ring focus:ring-lime-200 focus:outline-none"
    >
      {categories.map(category => (
        <option key={category.id} value={category.id}>
          {category.name}
        </option>
      ))}
    </select>
  </div>

  {/* Actividad */}
  <div>
    <label htmlFor="name" className="block text-lg font-bold text-gray-700 mb-1">
      Actividad
    </label>
    <input
      onChange={handleChange}
      value={activity.name}
      id="name"
      type="text"
      placeholder="Ej: Jugo de naranja o Levantar pesas"
      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 text-gray-700 shadow-sm focus:border-lime-500 focus:ring focus:ring-lime-200 focus:outline-none"
    />
  </div>

  {/* Calorías */}
  <div>
    <label htmlFor="calories" className="block text-lg font-bold text-gray-700 mb-1">
      Calorías
    </label>
    <input
      onChange={handleChange}
      value = {activity.calories}
      id="calories"
      type="number"
      placeholder="Ej: 500 o 300"
      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 text-gray-700 shadow-sm focus:border-lime-500 focus:ring focus:ring-lime-200 focus:outline-none"
    />
  </div>

  {/* Botón */}
  <div>
    <input
      type="submit"
      value="Guardar comida"
      className="w-full text-lg bg-lime-600 text-white font-semibold rounded-xl py-3 px-6 cursor-pointer
       hover:bg-lime-700 transition disabled:opacity-10"
      disabled = {!isValidActivity()}
    />
  </div>
</form>

  )
}
