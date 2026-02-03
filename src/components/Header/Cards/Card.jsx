import { IoMdTime } from "react-icons/io";
import { RiFireLine } from "react-icons/ri";
import PropTypes from 'prop-types'; 
const Card = ({card,handleWantToCook}) => {
  // console.log(card)
  const {
    calories,ingredients,preparing_time,recipe_image,recipe_name,
    short_description
    }=card
  return (
    <div className='p-6 rounded-3xl shadow-2xl max-w-[350px] mb-10 pt-10 border-2 border-gray-200
    hover:border-blue-700'>
      <img src={recipe_image} alt=""  className="max-w-[300px] rounded-2xl"/>
      <h3 className="text-2xl font-bold my-5">{recipe_name}</h3>
      <p>{short_description}</p>
      <h4 className="text-2xl font-bold my-5">ingredients: {ingredients.length}</h4>
      <ul className="border-y-2 p-5">
      {ingredients.map((item,i)=><li className="list-disc" key={i}>{item}</li>)}
      </ul>
      <div className="flex justify-between my-5">
        <div className="flex items-center gap-2"><span><IoMdTime /></span><p>{preparing_time}minutes</p></div>
        <div className="flex items-center gap-2"><span><RiFireLine /></span><p>{calories}calories</p></div>
      </div>
      <button onClick={()=>handleWantToCook(card)}
      className="btn bg-blue-800 font-bold text-white rounded-full mb-8">Want to Cook</button>



      
    </div>
  );
};
Card.propTypes ={
  card: PropTypes.object.isRequired,
  handleWantToCook: PropTypes.func.isRequired
}
export default Card;