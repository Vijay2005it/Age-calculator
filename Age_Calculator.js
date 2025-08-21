const Age_input = document.querySelector("#date");
const button = document.querySelector("#btn");
const today = new Date();

button.addEventListener("click" , () => {
    const dob = new Date(Age_input.value)
    const today = new Date();

    if(Age_input.value === "")
    {
        alert("Please Enter your Date of Birth!")
        return
    }


let Age_year=  today.getFullYear() - dob.getFullYear()
let Age_month = today.getMonth() - dob.getMonth()
let Age_day = today.getDate() - dob.getDate()

if(Age_day < 0)
{
    Age_month --;
    Age_day += new Date(today.getFullYear() ,today.getMonth(), 0 ) .getDate()
}

if(Age_month < 0)
{
    Age_year --;
    Age_month += 12;
}
const result = `You are ${Age_year} Years, ${Age_month} Months, ${Age_day} Days old.`;
const resultDiv = document.querySelector("#result");
resultDiv.textContent = result;

resultDiv.textContent = result;
})