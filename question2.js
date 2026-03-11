
/*let list = document.getElementById("list");

let li = document.createElement("li");*/

let itemRemovedHtml = document.createElement("p");

let theRemovedItemHtml = document.createElement("p");


//console.log(itemRemovedHtml)  this was for checking the elements I can use to style my element

console.log(itemRemovedHtml.style); 

itemRemovedHtml.style.color = "green";

theRemovedItemHtml.style.color = "red";

document.body.appendChild(itemRemovedHtml);

document.body.insertBefore(theRemovedItemHtml,itemRemovedHtml);

let itemRemoved = 0;


//this function helps to update the list when the user enters new task
const updateList = (item)=>{
    
    let list = document.getElementById("list");

    let li = document.createElement("li");

    li.innerHTML = item;

    list.appendChild(li);

    changeColorsOfLists();

}

//this update the count of items that were removed
const updateRemoval = (count)=>{
    itemRemovedHtml.innerHTML = `(${count}) item removed`;
}


//this function remove the items
const removeListItems = (item)=>{

    const list = document.getElementById("list");

    const allLists = list.querySelectorAll("li");

    // let itemRemovedText = document.createElement("p");

    console.log(allLists);

    let isFound = false;

    let listTobeRemoved = null;

    for(let i = 0; i < allLists.length ; i ++ ){

        let eachList = allLists[i];

        //console.log(eachList);

        if(eachList.innerHTML.toLowerCase() === item){
            isFound = true;
            listTobeRemoved = eachList;
            break;
        }

    }

    if(!isFound){
        alert("The item is not found");  //error handling(empty input)
        return;
    }

    list.removeChild(listTobeRemoved);

    itemRemoved ++;

    theRemovedItemHtml.innerHTML = listTobeRemoved.innerHTML;

    updateRemoval(itemRemoved);

    changeColorsOfLists();

    // itemRemovedText.innerHTML = listTobeRemoved.innerHTML;

}


document.getElementById("add").addEventListener("click" , (events) =>{

    events.preventDefault();

    let input = document.getElementById("item").value;

    let item = input.trim();

    if(!item){
        alert("Please enter your item"); //error handling(empty input)
        return;
    }

    document.getElementById("item").value = ""; //clear the input

    updateList(item);

})


document.getElementById("remove").addEventListener("click" , (events) =>{

    events.preventDefault();

    let input = document.getElementById("item").value;

    let item = input.trim().toLowerCase();

    // let itemRemovedText = 

    if(!item){
        alert("Please enter your item");  //error handling(empty input)
        return;
    }

    removeListItems(item);
    

    document.getElementById("item").value = "";  //clear the input
    
})

/*this function is for changing colors - I like use arrow functios but because it was the last thing to do I hade to
place it at the bottom another reason arrow function was not going to work if i placed it at the bottom and call it before I declared it*/

function changeColorsOfLists(){

    let theLists = document.getElementById("list");

    let li = theLists.querySelectorAll("li");

    console.log(li);

    for(let i = 0; i < li.length ; i++){

        let list = li[i];

        console.log(list);  // debugging

        if((i+1) % 2 == 0){
            list.style.background = "yellow";  // this makes the item at position 2 yellow
        }else{
            list.style.background = ""; // and if the item changes the position it change the background to default color
        }

    }
}

