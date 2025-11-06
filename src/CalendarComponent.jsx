import { Calendar, momentLocalizer } from 'react-big-calendar'
import moment from 'moment'
import { useState } from 'react';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import EventPopup from './EventPopup';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop'
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';


const localizer = momentLocalizer(moment);
const initialEvents = [
    // Monday
  {
    id: 1,
    title: "Data Structures",
    start: moment().startOf("week").add(1, "days").set({ hour: 9, minute: 0 }).toDate(),
    end: moment().startOf("week").add(1, "days").set({ hour: 10, minute: 0 }).toDate(),
  },
  {
    id: 2,
    title: "Mathematics II",
    start: moment().startOf("week").add(1, "days").set({ hour: 10, minute: 15 }).toDate(),
    end: moment().startOf("week").add(1, "days").set({ hour: 11, minute: 15 }).toDate(),
  },
  {
    id: 3,
    title: "Computer Networks Lab",
    start: moment().startOf("week").add(1, "days").set({ hour: 14, minute: 0 }).toDate(),
    end: moment().startOf("week").add(1, "days").set({ hour: 16, minute: 0 }).toDate(),
  },

  // Tuesday
  {
    id: 4,
    title: "Operating Systems",
    start: moment().startOf("week").add(2, "days").set({ hour: 9, minute: 0 }).toDate(),
    end: moment().startOf("week").add(2, "days").set({ hour: 10, minute: 30 }).toDate(),
  },
  {
    id: 5,
    title: "Database Management Systems",
    start: moment().startOf("week").add(2, "days").set({ hour: 11, minute: 0 }).toDate(),
    end: moment().startOf("week").add(2, "days").set({ hour: 12, minute: 0 }).toDate(),
  },
  {
    id: 6,
    title: "Physics Lecture",
    start: moment().startOf("week").add(2, "days").set({ hour: 14, minute: 0 }).toDate(),
    end: moment().startOf("week").add(2, "days").set({ hour: 15, minute: 0 }).toDate(),
  },

  // Wednesday
  {
    id: 7,
    title: "Data Structures Lab",
    start: moment().startOf("week").add(3, "days").set({ hour: 9, minute: 0 }).toDate(),
    end: moment().startOf("week").add(3, "days").set({ hour: 11, minute: 0 }).toDate(),
  },
  {
    id: 8,
    title: "Discrete Mathematics",
    start: moment().startOf("week").add(3, "days").set({ hour: 11, minute: 15 }).toDate(),
    end: moment().startOf("week").add(3, "days").set({ hour: 12, minute: 15 }).toDate(),
  },
  {
    id: 9,
    title: "Artificial Intelligence",
    start: moment().startOf("week").add(3, "days").set({ hour: 15, minute: 0 }).toDate(),
    end: moment().startOf("week").add(3, "days").set({ hour: 16, minute: 0 }).toDate(),
  },

  // Thursday
  {
    id: 10,
    title: "Software Engineering",
    start: moment().startOf("week").add(4, "days").set({ hour: 9, minute: 0 }).toDate(),
    end: moment().startOf("week").add(4, "days").set({ hour: 10, minute: 30 }).toDate(),
  },
  {
    id: 11,
    title: "Operating Systems Lab",
    start: moment().startOf("week").add(4, "days").set({ hour: 11, minute: 0 }).toDate(),
    end: moment().startOf("week").add(4, "days").set({ hour: 13, minute: 0 }).toDate(),
  },
  {
    id: 12,
    title: "Web Technologies",
    start: moment().startOf("week").add(4, "days").set({ hour: 15, minute: 0 }).toDate(),
    end: moment().startOf("week").add(4, "days").set({ hour: 16, minute: 0 }).toDate(),
  },

  // Friday
  {
    id: 13,
    title: "Machine Learning",
    start: moment().startOf("week").add(5, "days").set({ hour: 9, minute: 0 }).toDate(),
    end: moment().startOf("week").add(5, "days").set({ hour: 10, minute: 0 }).toDate(),
  },
  {
    id: 14,
    title: "Compiler Design",
    start: moment().startOf("week").add(5, "days").set({ hour: 11, minute: 0 }).toDate(),
    end: moment().startOf("week").add(5, "days").set({ hour: 12, minute: 0 }).toDate(),
  },
  {
    id: 15,
    title: "Project Discussion",
    start: moment().startOf("week").add(5, "days").set({ hour: 14, minute: 0 }).toDate(),
    end: moment().startOf("week").add(5, "days").set({ hour: 15, minute: 30 }).toDate(),
  },
];


export default function CalendarComponent(){
    const [events , setEvents ] = useState(initialEvents);
    const [selctedDAte, setSelctedDAte] = useState(null);
    const [isOPenEvent, setIsOPenEvent] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const DndCalendar=withDragAndDrop(Calendar)
    let handleSelectSlot=(slotInfo)=>{
        console.log(slotInfo)
        setSelctedDAte(slotInfo.start)
        setSelectedEvent(null)
        setIsOPenEvent(true)


    }
    let handleSelectEvent=(event)=>{
        console.log(event)
        setSelctedDAte(null)
        setSelectedEvent(event)
        setIsOPenEvent(true)


    }
    const handleSave=(eventData)=>{
        if(eventData.id){
            setEvents((prev)=>
                prev.map((ev)=> (ev.id=== eventData.id ? eventData:ev))

            )
        }else{
            const newEvent={
                ...eventData,
                id:events.length+1,

            };
            setEvents((prev)=>[...prev,newEvent])
        }

        setSelectedEvent(null)
        setIsOPenEvent(false)
        setSelctedDAte(null)


    }
    const handleEventDrop=({start,event,end})=>{
        console.log(event.id)
        const updatedEvent={...event,start,end}
        setEvents((prev)=>(
           prev= prev.map((e)=>(e.id===event.id ? updatedEvent:e))

            
        ))

    }

    return(
        <>
        <div >
            <DndCalendar
            selectable
            onEventDrop={handleEventDrop}
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            onSelectSlot={handleSelectSlot}
            onSelectEvent={handleSelectEvent}
            style={{ height: "90vh" }}
            />
        </div>
        {isOPenEvent && ( 
            <EventPopup
              isOpen={isOPenEvent}
              onClose={()=>setIsOPenEvent(false)}
              onSave={handleSave}
              date={selctedDAte}
              event={selectedEvent}/>
        )}
        </>
    )
}