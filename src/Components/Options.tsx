import {type Dispatch } from 'react';
import { type QuestionType } from "./Question"


interface OptionsProps{
    question : QuestionType,
    dispatch: Dispatch<any>,
    answer:number;
}


const Options = ({question,dispatch,answer}:OptionsProps) => {
const hasAnswered = answer !== null;

return(
    <div className="options">
    {question.options.map((option,index)=><button onClick={()=>dispatch({type:'newAnswer', payload:index })} disabled={hasAnswered} key={option} 
    className={`btn btn-option ${index === answer ? 'answer' : ''} 
    ${
        hasAnswered ? index === question.correctOption ? "correct" : 'wrong':''} `}>{option}</button>)}
    </div>  
)

}



export default Options