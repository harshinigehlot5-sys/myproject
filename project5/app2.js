// const URL ="https://cat-fact.herokuapp.com/facts";
// const factPara =document.querySelector("#fact");
// const btn =document.querySelector("#btn");

// const getFacts =async ()=>{
// console.log("getting data....");
// let response = await fetch (URL);
// console.log(response);
// let data =await response.json();

// factPara.innerText =data[0].text;
// };

// function getFacts(){
//     fetch(URL)
//     .then ((Response) =>{
//         return
//     }
// }

// btn.addEventListener("click",getFacts);


const BASE_URL ="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/usd/inr.json"
 
const dropdowns =document.querySelectorAll(".dropdown select");
const btn =document.querySelectorAll("form button");
const fromCurr =document.querySelector("from select");
const toCurr =document.querySelector(".from select");
const msg =document.querySelector(".msg");

for(let select of dropdowns){
    for (currcode in countryList){
        let newOption =document.createElement("option");
        newOption.innerText =currcode;
        newOption.value=currcode;
        if(select.name === "from"&& currcode ==="USD"){
            newOption.selected = "Selected";

        }
        else if (select.name === "to" && currcode === "INR"){
            newOption.selected ="selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change",(evt)=>
    {
        updateFlag(evt.target);
    }

}

const updateFlag =(element)=>{
    let currcode =element.value;
    let countryList =countryList(currcode);
    let newSrc ='https://flagsapi.com/${countrycode}/flat/64.png';
     let img = element.parentElement.querySelector("img");
     img.src =newSrc;
};

btn.addEventListener("click",(evt)=>{
    evt.preventDefualt();
    updateExchangeRate();
});
window.addEventListener("load",() =>{
    updateExchangeRate();
});


    // let amount =document.querySelector(".amount input");
    // let amtVal = amount.value;
    // if(amtVal === "" || amtVal <1){
    //     amount.value =1;
    //     amount.value ="1";
    // }

//    const URL ='${BASE_URL}/${fromCurr.value.toLowercase()}/${toCurr.value.toLowerCase()}.json';
//    let response =await fetch(URL);
//    let data =await response.json();
//    let rate =data{toCurr.value.toLowerCase()};

//    let finalamount = amtval*rate;
// //    console.log(data);
// msg.innerText ='${amtval} ${fromCurr.value} = ${finalAmount} ${toCurr.value}'

// });