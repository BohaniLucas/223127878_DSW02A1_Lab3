

document.getElementById("Execute").addEventListener("click" , (events)=>{

    events.preventDefault();

    let userInput = document.getElementById("sentence").value;

    const wordsHtml = document.getElementById("words");

    const countHtml = document.getElementById("count");

    const sentCount = document.getElementById("sent-count");

    let word = userInput.trim();

    const words = word.split(" ");

    const wordStorage = []; // will store teh words so that I can loop through them and find anything I do not want

    const wordWithoutSpecial = []; // will store the words but not the special characters

    //this function get the words and store it in my first Array the wordStorage it will take everything
    for(let i = 0 ; i < words.length; i++){
        let eachWord = words[i];

        if(eachWord === " "){
            continue
        }
        wordStorage.push(eachWord);
    }


    // This loop checks any character that is not the a letter and a number 
    for(let x = 0 ; x < wordStorage.length ; x ++){

        let eachWord = wordStorage[x];

        if(eachWord  >= 'A' && eachWord  <= 'Z' || eachWord  >= 'a' && eachWord  <= 'z'){
            wordWithoutSpecial.push(eachWord); //this will store anything that is between a and z or A and Z making it not case sensitive
        }
        else if(eachWord >= '0' && eachWord <= '9'){ 
            wordWithoutSpecial.push(eachWord ); // this will store any character that is a number and store it in the array
        } 

    }

    console.log(wordStorage + "This one..."); // debugging purposes

    console.log(wordWithoutSpecial);  //debugging purposes

    let eachWord = "";

    for(let i = 0;i <wordWithoutSpecial.length ; i ++){
        eachWord += `<span style="text-decoration: underline;">${wordWithoutSpecial[i]}</span>`  + " "; // this will style each line
    }

    wordsHtml.innerHTML = `${eachWord}`; // display the words

    countHtml.innerHTML = wordWithoutSpecial.length;  //get the length of the word and display it in html

    sentCount.value = wordWithoutSpecial.length; //get the length of the word and display it in html using .value beacuse when we take somthing form an input we use .value to even make it clear after submitting we use .value = ""

})