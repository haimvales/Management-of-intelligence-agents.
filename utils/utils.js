
//id  name  status  area
export function add (arr,name,id,status,area){
    let obj = {name,id,status,area}
    arr.push(obj)
}
export function sortbyvalue(arr,value){
    return arr.toSorted((a, b) => a[value].localeCompare(b[value]))
}

export function filterbyname(arr,name){
    return arr.filter(elemnt => elemnt.name == name)
}

export function filterbyid(arr,id){
    return arr.filter(elemnt => elemnt.id == id)
}

export function deletebyid(arr,id){
    let index = arr.find(element => element.id == id)
    if(index != undefined){
        arr.splice(index,1) 
        console.log('agent is delete');}     
    else
    console.log(`no found`);
}

export function editstatus(arr,id,new_status){
    let index = arr.find(element => element.id == id)
    arr[index].status = new_status
}

export function editarea(arr,id,new_area){
    let index = arr.find(element => element.id == id)
    arr[index].area = new_area
}

export const arr_fn = [
    {name:add,num:1},
    {name:sortbyvalue,num:1},
    {name:filterbyname,num:1},
    {name:filterbyid,num:2},
    {name:editstatus,num:2},
    {name:editarea,num:2},
    {name:deletebyid,num:3}
]
