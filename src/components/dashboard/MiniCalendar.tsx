import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CalendarEvent } from "@/types/calendar";
const weekDays=["S","M","T","W","T","F","S"];
function eventDateParts(event:CalendarEvent){if(event.isAllDay){const [year,month,day]=event.start.split("-").map(Number);return {year,month:month-1,day};}const date=new Date(event.start);return {year:date.getFullYear(),month:date.getMonth(),day:date.getDate()};}
export default function MiniCalendar({events,connected,todayCount}:{events:CalendarEvent[];connected:boolean;todayCount:number}){
 const today=new Date();const year=today.getFullYear();const month=today.getMonth();const firstWeekday=new Date(year,month,1).getDay();const daysInMonth=new Date(year,month+1,0).getDate();const daysInPreviousMonth=new Date(year,month,0).getDate();
 const monthLabel=new Intl.DateTimeFormat("en-US",{month:"long",year:"numeric"}).format(today);
 const eventDays=new Set(events.map(eventDateParts).filter(date=>date.year===year&&date.month===month).map(date=>date.day));
 const demoDays=new Set([today.getDate()+2,today.getDate()+5].filter(day=>day<=daysInMonth));
 const cells=Array.from({length:42},(_,index)=>{const dayOffset=index-firstWeekday+1;if(dayOffset<1)return {day:daysInPreviousMonth+dayOffset,currentMonth:false};if(dayOffset>daysInMonth)return {day:dayOffset-daysInMonth,currentMonth:false};return {day:dayOffset,currentMonth:true};});
 const meetingText=`${todayCount} ${todayCount===1?"meeting":"meetings"} today`;
 return <section className="panel calendar-panel"><div className="panel-head"><div><span className="eyebrow">Calendar</span><h2>{monthLabel}</h2></div><div><button aria-label="Previous month"><ChevronLeft size={17}/></button><button aria-label="Next month"><ChevronRight size={17}/></button></div></div><div className="calendar-grid">{weekDays.map((day,index)=><b key={`${day}-${index}`}>{day}</b>)}{cells.map((cell,index)=>{const hasEvent=cell.currentMonth&&(connected?eventDays.has(cell.day):demoDays.has(cell.day));return <button className={`${cell.currentMonth?"":"muted"} ${cell.currentMonth&&cell.day===today.getDate()?"selected":""} ${hasEvent?"has-event":""}`} key={index}>{cell.day}</button>;})}</div><div className="calendar-note"><i/>{connected?meetingText:"Connect to sync your calendar"}</div></section>;
}
