import { ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";

const CyberTeam = () => {
  const [experts, setExperts] = useState([]);
  const [cart, setCart] = useState([]);
  const [message,setMessage]=useState("")
  useEffect(() => {
    fetch('/experts.JSON')
      .then(res => res.json())
      .then(data => setExperts(data));
  }, []);
  const handleAddToCart = (expert) => {
    if (!cart.find((item) => item.id == expert.id)) {
      setCart([...cart, expert]);
    }
  };

  const handleConfirm=()=>{
    setMessage("✅ Your Cyber Security Team has been confirmed!")
    setTimeout(()=>setMessage(""),2000);
  };
  const calculatePrice = cart.reduce((sum, expert) => sum + expert.salary, 0);

  return (
    <div className="p-8">
      <div className="bg-orange-200 mt-2 px-2 py-2">
        <h1 className="text-2xl text-center font-semibold">Make a Cyber Security Team</h1>
        <p className="text-xl text-center font-semibold">Our server is under attact so we need to hire a special cyber security team</p>
        <h1 className="text-xl text-center font-semibold">Total Budget: 10 Million</h1>
      </div>
      {/*Experts List*/}
      <div className="flex p-6 gap-6">
        <div className="grid grid-cols-3 gap-4 flex-1">{experts.map((expert) => (
          <div key={expert.id} className="border rounded-xl p-4 text-center shadow-2xl bg-white">
            <img src={expert.img} alt={expert.name} className="w-24 h-24 mx-auto rounded-full" />
            <h2 className="text-lg font-bold mt-2">{expert.name}</h2>
            <p className="text-xl text-gray-600">Age: {expert.age}</p>
            <p className="text-xl text-gray-700">{expert.designation}</p>
            <p className="text-xl text-gray-700">{expert.address}</p>
            <p className="font-medium mt-1 text-xl">Salary: ${expert.salary}</p>
            <div className="flex justify-center">
              <button  onClick={() => handleAddToCart(expert)} type="submit" className="mt-2 bg-blue-500 text-white px-4 py-1 rounded hover:bg-green-500  flex items-center gap-2"><ShoppingCart/>Add to List</button>
            </div>
          </div>
        ))};
        </div>
        {/* Cart Section */}
        <div className="bg-gray-100 px-3 py-4 rounded-2xl border-2">
          <h3 className="w-full border rounded-xl p-4 shadow-lg bg-amber-100 text-xl">Expert Added: {cart.length} </h3>
          <h4 className="text-xl font-bold ">Total Cost ${calculatePrice}</h4>
          <ul className="mt-3 space-y-4">{cart.map((exp) => (
            <li key={exp.id} className="flex items-center gap-2 border-b pb-1">
              <img src={exp.img} alt={exp.name}  className="w-10 h-10 rounded-full"/>
              <p className="text-xl">{exp.name}</p>
            </li>
          ))}
          </ul>
          <button type="button" className="mt-4 w-96 bg-sky-500 text-white py-2 rounded hover:bg-blue-500" onClick={handleConfirm}>Confirm List</button>

          {message&&(<div className="mt-3 p-3 bg-green-100 rounded-lg shadow">{message}</div>)}
        </div>
      </div>
    </div>

  );
};

export default CyberTeam;