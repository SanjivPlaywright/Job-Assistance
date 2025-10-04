const countCharOccur = () =>
{
    let input = "MadaM";
    let splitinput = input.split("");
    let countoccurance = {};

    for (let i=0; i<=splitinput.length-1;i++)
    {
        let char = splitinput[i];
        if(countoccurance[char])
        {
            countoccurance[char]++;
        }
        else{
            countoccurance[char]=1;
        }
    }
    console.log(countoccurance);
    
}
countCharOccur();