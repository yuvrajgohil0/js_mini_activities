let url = "https://dog.ceo/api/breeds/image/random";

let btn = document.querySelector("button");

btn.addEventListener("click", async ()=>{
    let image = await getImage();

    let img = document.querySelector("#result");

    img.setAttribute("src",image);
})

async function getImage() {
    try{
        let res = await axios(url);
        return res.data.message;
    }catch(e){
        console.log("ERROR - ",e);
    }
}