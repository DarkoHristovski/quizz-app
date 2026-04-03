import { useEffect, useReducer } from 'react'

import Header from './Components/Header';
import Main from './Components/Main';
import Loader from './Components/Loader';
import Error from './Components/Error';
import Home from './Components/Home';
import Question from './Components/Question';
import './App.css'
import './index.css'


const initialState ={
  questions: [],
  //'loading', 'error', 'ready', 'active', 'finished',
  status: 'loading',
  index:0
};



const reducer = (state, action)=>{
switch(action.type){
case 'dataReceived':
return{
  ...state,
  questions:action.payload,
  status:'ready'
}
case 'dateFailed':
  return {
    ...state,
    status: 'error',
  }
  case 'start':
    return {
      ...state,
      status:'active'
    }

default:
  throw new Error('Action unknown')
  }
}


function App() {
const [{questions,status, index}, dispatch] = useReducer(reducer, initialState);

const numQuestions = questions.length;

const url:string = 'http://localhost:8000/questions';

  useEffect(()=>{
    fetch(url)
    .then(res=>res.json())
    .then(data=>dispatch({type:'dataReceived', payload:data}))
    .catch((err)=>dispatch({type:'dataFailed'}))
  },[])




  return (
    <div className='app'>
     <Header/>
     <Main>
     {status === 'loading' && <Loader/>}
     {status === 'error' && <Error/>}
     {status === 'ready' && <Home dispatch={dispatch} numQuestions={numQuestions}/>}
     {status === 'active' && <Question question={questions[index]}/>}
     </Main>
    </div>
  )
}

export default App
