import input from 'analiza-sync'
import { access_authorized, agents } from "./db/db.js";
import { arr_fn } from "./utils/utils.js";

let run = true
const name = input("enter your name")
const password = input("enter your password")
const isinarr = access_authorized.find(elemnt => elemnt.name == name && elemnt.password == password)
if (!(isinarr))
    run = false
let show_fn = arr_fn.filter(elemnt => elemnt.num <= isinarr.Classification_level)

while(run === true){
    show_fn.forEach((element,index) => {
        console.log( `if you wont to: ${element.name.name} enter ${index}` );  
    });
    let enter = input("if you wont exit enter -1")
    switch (enter) {
        case '-1':
            run = false;
            break;
        case '0':
            // let obj = input("Example: {name: id: status: area: }");
            let name_obj = input(" {name: ? }");
            let id_obj = input(" {id: ? }");
            let status_obj = input(" {status: ? }");
            let area_obj = input(" {area: ? }");
            show_fn[0].name(agents,name_obj,id_obj,status_obj,area_obj);
            break;
        case '1':
            let value = input("Example: area[Iran,Lebanon,Gaza] or status[Retired,Discovered,Active in the mission,Active without a mission]");
            console.log(show_fn[1].name(agents,value));
            break;
        case '2':
            let name = input("enter name find");
            console.log(show_fn[2].name(agents,name));
            break;
        case '3':
            let id = input("enter id find");
            console.log(show_fn[3].name(agents,id));
            break;
        case '4':
            let status = input("enter status edit") ;        
            show_fn[4].name(agents,status);
            break;
        case '5':
            let area = input("enter area edit") ;        
            show_fn[5].name(agents,area) ;
            break  ;         
        case '6':
            let id_delete = input("enter id delete")   ;      
            show_fn[6].name(agents,id_delete)  ;
            break;
        default:
            break;
    }
}