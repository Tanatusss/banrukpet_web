

const FormSelect = ({ register, name, errors, options }) => (
  <div className="flex flex-col w-full max-w-md items-center">
    <select {...register(name)} className="border w-60 rounded-md border-white p-1 px-4 bg-orange-400">
      <option value="">Select a {name}</option>
      {options.map((type) => (
        <option key={type} value={type}>
          {type}
        </option>
      ))}
    </select>
    {errors[name] && <p className="text-red-500 text-sm">{errors[name].message}</p>}
  </div>
);


export default FormSelect