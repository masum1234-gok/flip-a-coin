console.log('running...');
let div = document.getElementsByTagName("div")[0];
let button =document.getElementsByTagName("button")[0];
let prom1 = new Promise((resolve, reject) => {
    button.addEventListener("click",() => {
        div.innerText = "Flipping…";
        button.innerHTML="Please Wait..."
    setTimeout(() => {
        let a = Math.random();
        console.log(a)
        if (a < 0.5) {
            div.innerText = "Tails";
            console.log("Tails")
            button.innerText = "Flip Again";
            
            reject("Tails");
        } else {
            console.log("Heads")
            div.innerText = "Heads";
        button.innerText = "Flip Again";

            resolve("Heads");
        }
        return a
}, 1500); // 1.5 seconds delay
});
});
prom1.then((a) => {
    console.log(a);
}).catch((err) => {
    console.log(err);
});