import Options from "./Options";
import {type Dispatch } from 'react';
export interface QuestionType {
    question: string;
    options: string[];
    correctOption: number;
    points: number;
  }
  
  type QuestionProps = {
    question: QuestionType;
    dispatch: Dispatch<any>,
    answer:string;
  };


const Question = ({question, dispatch, answer}:QuestionProps) =>{
return(
    <div>
       <h4> {question.question}</h4>
<Options question={question} answer={answer} dispatch={dispatch} />
        </div>
)

}


export default Question;
