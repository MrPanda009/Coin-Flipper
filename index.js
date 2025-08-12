function flipcoin(){
    const inputno = document.getElementById("inputno").value;
    const coinresult = document.getElementById("Flipresult");
    const coinimages = document.getElementById("Flipimages");
    const images = [];
    const values = [];

    for(let i=0 ;i < inputno; i++){
        const a = Math.floor(Math.random()* 2) + 1;
        if(a==1){
            values.push("Heads");
            images.push(`<img src="Coin_Images/Heads_small.png" class="head_img"/>`);
        }
        else{
            values.push("Tails");
            images.push(`<img src="Coin_Images/Tails_small.png" class="tail_img"/>`);
        }
    }
    coinresult.textContent = `Coins: ${values.join(",")}`;
    coinimages.innerHTML = images.join('');
}