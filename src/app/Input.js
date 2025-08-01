

const Input = ({value, type, id, handleOnChange, placeholder, className}) => {
  return (
    <div>
      <input value={value} type={type} id={id} placeholder={placeholder} required onChange={handleOnChange} className={`px-4 py-2 ${className}`}/>
    </div>
  );
};

export default Input;
