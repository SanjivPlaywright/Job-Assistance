const vowels = () => 
    {
    let input = "function";
    let splitinput = input.split("");
    let vowelschar = ['a','e','i','o','u'];
    let count=0;
    

    for (let i=0;i<=splitinput.length-1;i++)
    {
        let char = splitinput[i];
        if(vowelschar.includes(char))
        {
            count++;
        }
       
    }
    return count;


}
    console.log("The vowels count is ", vowels());

