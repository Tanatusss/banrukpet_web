

const FormSelectPet = ({ register, name, errors, options }) => (
  <div className="flex flex-col w-full max-w-md items-center">
    <select {...register(name)} className="border w-60 rounded-md border-white p-1 px-4 bg-orange-400">
      <option value="">เลือกสัตว์เลี้ยง</option>
      {Array.isArray(options) && options.map((pet) => ( 
        <option key={pet.id} value={pet.id}>
          {pet.name}
        </option>
      ))}
    </select>
    {errors[name] && <p className="text-red-500 text-sm">{errors[name].message}</p>}
  </div>
);


export default FormSelectPet