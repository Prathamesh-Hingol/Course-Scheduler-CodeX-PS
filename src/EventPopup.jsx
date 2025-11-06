import React, { useEffect, useState } from 'react'
import './Popup.css'

export default function EventPopup ({isOpen , onClose , onSave , date , event}) {
  
  const [inputHandler, setInputHandler] = useState({title:"",start:"",end:""});
  const formHandler=(e)=>{
    let nevent=e;

    setInputHandler(()=>{
      inputHandler[nevent.target.name]=nevent.target.value
      return{...inputHandler}
    })

  }
  const handleSumbit=(e)=>{
    console.log(e)
    console.log(inputHandler.start)
    e.preventDefault()
    onSave({
      id:event?.id,
      title:inputHandler.title,
      start: new Date(inputHandler.start),
      end: new Date(inputHandler.end)

    })

  }
  useEffect(()=>{
    if(event){
      setInputHandler((prev)=>{
        prev.title=event.title
        prev.start=event.start.toISOString().slice(0,16) 
        prev.end=event.end.toISOString().slice(0,16) 

        return{...prev}

      })
    }else if(date){
      setInputHandler((prev=>{
        let defaultStart= new Date(date.getTime()+60*60*1000)  
        let defaultEnd= new Date(defaultStart.getTime()+ 60*60*1000)
        prev.start=defaultStart.toString().slice(0,16) 
        prev.end=defaultEnd.toString().slice(0,16) 
        console.log(prev.start)
         
        return{...prev}

      }))
    }

  },[event,date])
    
  return (
    <div className='div1'>
      
      <div className="div2">
        <h2>{event?"Edit Event":"Create Event"}</h2>
        <form onSubmit={handleSumbit}>
          <div className='common'>
            <label>
              Title:
            </label>
            <input placeholder='' value={inputHandler.title} name='title' onChange={formHandler} className='Etitle'/>
          </div>
          <div className='start common'>
            <label>
              Start:
            </label>
            <input placeholder='' type='datetime-local' value={inputHandler.start} name='start' onChange={formHandler} className='Etitle'/>
          </div>
          <div className='end common'>
            <label>
              End:
            </label>
            <input placeholder='' type='datetime-local' value={inputHandler.end} name='end' onChange={formHandler} className='Etitle'/>
          </div>
          <button className='savebtn common' onClick={handleSumbit} type='submit'>Save</button>
          <button onClick={onClose}>Close</button>



        </form>

      </div>
    </div>
  )
}
