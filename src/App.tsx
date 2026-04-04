import { useEffect, useReducer } from 'react'

import Header from './Components/Header';
import Main from './Components/Main';
import Loader from './Components/Loader';
import Error from './Components/ErrorFallback';
import Home from './Components/Home';
import Question from './Components/Question';
import NextButton from './Components/NextButton';
import Progress from './Components/Progress';
import FinishScreen from './Components/FinishScreen';


import './App.css'
import './index.css'




const initialState ={
  questions: [],
  //'loading', 'error', 'ready', 'active', 'finished',
  status: 'loading',
  index:0,
  answer:null,
  points:0
};



const reducer = (state:any, action:any)=>{
switch(action.type){
case 'dataReceived':
return{
  ...state,
  questions:action.payload,
  status:'ready'
}

case 'dataFailed':
  return {
    ...state,
    status: 'error',
  }


  case 'start':
    return {
      ...state,
      status:'active',
    }

    case 'newAnswer':
      const question = state.questions.at(state.index);
    return{
      ...state,
      answer:action.payload,
      points:action.payload === question.correctOption ? state.points + question.points : state.points 
    }

    case 'nextQuestion':
      return{
        ...state,
        index:state.index + 1,
        answer:null
      }

      case 'finish':
        return{
          ...state,
          status : 'finished'
        }

default:
  throw new window.Error("Action unknown");
  }
}


function App() {
const [{questions,status, index, answer, points}, dispatch] = useReducer(reducer, initialState);
const numQuestions = questions.length;
const maxPossiblePoints = questions.reduce((prev: any,cur: any)=>prev+cur.points,0)



const url:string = 'http://localhost:8000/questions';

  useEffect(()=>{
    fetch(url)
    .then(res=>res.json())
    .then(data=>dispatch({type:'dataReceived', payload:data}))
    .catch(() => dispatch({ type: 'dataFailed' }))
  },[])




  return (
    <div className='app'>
     <Header/>
     <Main>
     {status === 'loading' && <Loader/>}
     {status === 'error' && <Error/>}
     {status === 'ready' && <Home dispatch={dispatch} numQuestions={numQuestions}/>}
     {status === 'active' && (
     <>
     <Progress answer={answer} index={index} numQuestions={numQuestions} points={points} maxPossiblePoints={maxPossiblePoints}/>
     <Question answer={answer} dispatch={dispatch} question={questions[index]}/>
     <NextButton index={index} numQuestions={numQuestions} answer={answer} dispatch={dispatch} />
     </>
     )
     }
     {status === 'finished' && <FinishScreen points={points} maxPossiblePoints={maxPossiblePoints}/>}
     </Main>
    </div>
  )
}

export default App
