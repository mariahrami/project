const score=80;
if(score>=90){
    console.log("Grade: A");
}
else if(score>=80){
    console.log("Grade: B");
}  
else if(score>=70){
    console.log("Grade: C");
}   
else if(score>=50){
    console.log("Grade: F");
}

const multiply = (a, b) => {
    return a * b;
}   
console.log(multiply(5, 10));

const cities=["Amman","Irbid","Ajloun"];
cities.push("Zarqa");
cities.pop();
console.log(cities[1]);

