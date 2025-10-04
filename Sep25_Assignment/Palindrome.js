let originalstr="MadaM";
 let reverseoutput="";
function Palindrome() {
    
    let stringReverse=originalstr.split("");
   // let reverseoutput="";

    
    for (let i = stringReverse.length-1; i>=0; i--) {
        reverseoutput = reverseoutput+stringReverse[i];
           
        
    }
    return reverseoutput;
}
console.log("The reverse output will be "+Palindrome());
if (reverseoutput===originalstr) {
    console.log("Given string is palindrome");    
    
}
else{
    console.log("Given string is not palindrome");
    
}