

const FormSelectService = ({ register, name, errors, options }) => (
  <div className="flex flex-col w-full max-w-md items-center">
    <select {...register(name)} className="border w-60 rounded-md border-white p-1 px-4 bg-orange-400">
      <option value="">เลือกบริการ</option>
      {options.map((service) => (
        <option key={service.id} value={service.id}>
          {service.name}
        </option>
      ))}
    </select>
    {errors[name] && <p className="text-red-500 text-sm">{errors[name].message}</p>}
  </div>
);


export default FormSelectService