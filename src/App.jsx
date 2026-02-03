import { useState } from 'react'
import './App.css'
import Banner from './components/Header/Banner'
import Header from './components/Header/Header'
import Card from './components/Header/Cards/Card';
import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';
import Footer from './components/Footer/Footer';
function App() {
  const notify = () => toast.error('Already Exist!', {
    position: "top-center",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
  
    });
  const [cards,setCards] = useState([]);
  const [wantCooks, setWantCooks] = useState([]);
  const [currentCooks, setCurrentCooks] = useState([]) 
  const [totalTime, setTotalTime]= useState(0);
  const [totalCal,setTotalCal] = useState(0);


  useState(()=>{
    fetch('fakeData.json')
    .then(res=> res.json())
    .then(data=>setCards(data))
  },[])
  

  const handlePreparing = card =>{
    // console.log(card);
    const totalCalorie = totalCal + card.calories;
    setTotalCal(totalCalorie);

    const totalPreparedTime = totalTime + card.preparing_time;
     setTotalTime(totalPreparedTime);

    const updateCurrentCooks = [...currentCooks,card];
    setCurrentCooks(updateCurrentCooks);

     const remainingCooks = wantCooks.filter(cook=>cook.recipe_id !== card.recipe_id);
     setWantCooks(remainingCooks);
    
  }
 

  const handleWantToCook = card =>{
    
    

    const isExist = wantCooks.find(cook=>cook.recipe_id === card.recipe_id);
    if(!isExist){
      const addedCooks = [...wantCooks,card];
      setWantCooks(addedCooks);
    }
    else{
      notify()
    }
    // console.log(card)
    
    
  }
  // console.log(wantCooks)
  return (
    <>



      <div className='max-w-7xl mx-auto'>
     <Header></Header> 
     <Banner></Banner> 
     
     <div className='max-w-lg text-center mx-auto my-20'>
      <h2 className='text-3xl font-bold my-6'>Our Recipes</h2>
      <p>Our delicious cooked prawns are one of our best-selling items. They are easy to prepare and come pre-cooked for convenience. Whether added to a salad or next to rice with a butter lemon dressing, our cooked prawns won’t disappoint.</p>
     </div>
     <main className='md:flex flex-col-reverse md:flex-row'>
     <ToastContainer/>
         {/* food menu container  */}
      <div className='md:w-2/3 grid md:grid-cols-2 m-3'>
      {cards.map((card,idx)=><Card card={card} key={idx}
      handleWantToCook = {handleWantToCook}
      ></Card>)}
      </div>

         {/* cooking statement container  */}
      <div className='md:w-1/3'>
            
               {/* want to cook  */}
      <div  className='mb-14'>



        <div className='flex items-center justify-center p-5 bg-gray-50 max-w-full rounded-xl shadow-xl '>
          <h2 className='text-2xl font-bold'>Want to Cook: {wantCooks.length}</h2>
        </div>

        <div className="overflow-x-auto my-8">
  <table className="table">
    {/* head */}
    <thead>
      <tr className='font-bold'>
        <th></th>
        <th>Name</th>
        <th>Time</th>
        <th>Calories</th>
      </tr>
    </thead>
    <tbody>
    {
      wantCooks.map((cook,idx)=>
      (<tr key={idx}>
        <th>{idx+1}</th>
        <td>{cook.recipe_name}</td>
        <td>{cook.preparing_time}</td>
        <td>{cook.calories}</td>
        <td><button onClick={()=>handlePreparing(cook)}
        className='btn text-xs px-1 py-1 bg-blue-800 text-white'>Preparing</button></td>
      </tr>)

      )
  }
    </tbody>
  </table>
</div>



      </div>








                 {/* currently cooking  */}
                 <div>

                 <div className='flex items-center justify-center p-5 bg-gray-50 max-w-full rounded-xl shadow-xl '>
          <h2 className='text-2xl font-bold'>Current Cooking:{currentCooks.length}</h2>
        </div>


                 <div className="overflow-x-auto my-8">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
       
        <th></th>
        <th>Name</th>
        <th>Time </th>
        <th>Calories</th>
      </tr>
    </thead>


    <tbody>
    {
      currentCooks.map((cook,idx)=>
      (
      <tr key={idx}>
        <th>{idx+1}</th>
        <td>{cook.recipe_name}</td>
        <td>{cook.preparing_time}</td>
        <td>{cook.calories}</td>
        
      </tr>)
      
      )
  }
  
      <tr>
        <th></th>
        <td></td>
        <td className='font-bold'>Total time={totalTime} min<br></br></td>
        <td className='font-bold'>Total calories={totalCal} cal<br></br></td>
      </tr>
    </tbody>
  </table>
</div>



                 </div>
  </div>
     </main>

     
       </div>

       <Footer></Footer>    
    </>
  )
}

export default App
