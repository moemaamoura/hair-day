import { schedulesDay } from "../schedules/load.js"

const selectedDate = document.getElementById("date")

//recarrega a lista de horarios quando o input de data mudar 
selectedDate.onchange = () => schedulesDay()