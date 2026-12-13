//1.if statamnt
let a=5;
let b=5;

if(a==b){
    console.log("Hello shammi");
}

//2.if else statement

let age=20;
if(age>=18)
{
    console.log(" eligible for vote");
}
else{
    console.log("Not Eligible for vote")
}
//3.Else if ladder
let score=90;
if(score>=90)
{
    console.log("Grade A")
}
else if (score>=85 && score<90) 
    {
    console.log("Grade B");
} 
else if(score>=70 && score<80)
{
console.log("Grade c");
}
else
    {
    console.log("Grade D");
}

//nested if
let personage=23;
let persoweight=34;
if(personage>18)
{
    if(persoweight>56)
    {
        console.log("Eligible")
    }else
        {
        console.log("not eligible")
    }
    }else
        {
        console.log("age is not greather than 18")

            }

        
//switch statemet
let day=1;
let dayame;

switch(day){
    case 1:
    dayame="Moday";
    console.log(dayame)
        break;

        case 2:
            dayame="Tuesday";
            console.log(dayame)
            break;

            case 3:
                dayame="Wednesday";
                console.log(dayame)
                break;
                default:
                    dayame="weekend";



}