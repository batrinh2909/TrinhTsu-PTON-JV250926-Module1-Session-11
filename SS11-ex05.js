let weight = Number(prompt(`Insert your weight (kg)`))

let height = Number(prompt(`insert your height (m)`))

let bMI = weight / ( height * height)

console.log ( bMI )

if (bMI < 18.5) {
    alert('skinny');
} else if (bMI >= 40) { 
    alert('type 3 obesity');
} else if (bMI >= 35) {
    alert('type 2 obesity');
} else if (bMI >= 30) {
    alert('type 1 obesity');
} else if (bMI >= 25) {
    alert('pre-obesity'); 
} else if (bMI >= 18.5) {
    alert('normal');
} else {  
    alert('Maintain your weight'); 
}
