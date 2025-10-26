const prompt = document.querySelector("#prompt");
const submitbtn = document.querySelector("#submit");
let chatcontainer = document.querySelector(".chat-container");
let imagebtn = document.querySelector('#image');
let imageinput = document.querySelector("#image input")

const Api_Url="https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyCC4cmwMxhbMvloZ80x2iP-j35nOOvGCT0" 
  //-H "x-goog-api-key: $GEMINI_API_KEY"
function createchatbox(html,classes){
    let div = document.createElement("div");
    div.innerHTML = html;
    div.classList.add(classes);
    return div;
}

let user = {
    message:null,
    file:{
        mime_type:null,
        data: null,
    }
}
async function generateresponse(aichatbox) {
    let text = aichatbox.querySelector(".ai-chat-area")
    let RequestOption={
        method:"POST",
        headers:{'Content-Type': 'application/json'},
        body:JSON.stringify({
    "contents": [
      {"parts":[{"text":user.message},(user.file.data?[{"inline_data":user.file}]:[])

      ]
        }]
        })
    }
    try{
        let response= await fetch(Api_Url,RequestOption)
        let data = await response.json()
        let apiResponse=data.candidates[0].content.parts[0].text.
        replace(/\*\*(.*?)\*\*/g,"$1").trim();
        console.log(apiResponse);
        text.innerHTML=apiResponse;
    }
    catch(error){
        console.log(error);
        
    }
    finally{
         chatcontainer.scrollTo({top:chatcontainer.scrollHeight,behavior:"smooth"})

    }
    
}




function handlechatresponse(message){
    user.message = message;
    let html = `<img src="user.png" alt="" id="userimage" width="8%">
            <div class="user-chat-area">
                ${user.message}
                ${user.file.data?`<img src="data:${user.file.mime_type};base64,${user.file.data}"
                 class="chooseimg />` : ""}
            </div>`
    prompt.value = "";
    let userchatbox = createchatbox(html,"user-chatbox");
    chatcontainer.appendChild(userchatbox);
    chatcontainer.scrollTo({top:chatcontainer.scrollHeight,behavior:"smooth"})

    setTimeout(()=>{
        let html = ` <img src="ai.png" alt="" id="aiimage" width="50">
            <div class="ai-chat-area">
            </div>`
            let aichatbox = createchatbox(html,"ai-chatbox")
            chatcontainer.appendChild(aichatbox);
            generateresponse(aichatbox)

    },600);

}
prompt.addEventListener("keydown",(e)=>{
    if(e.key=="Enter"){
        handlechatresponse(prompt.value);
    }
   
   
})

submitbtn.addEventListener("click",()=>{
    handlechatresponse(prompt.value);
})

imageinput.addEventListener("change",()=>{
    const file = imageinput.files[0];
    if(!file){
        return ;
    }
    let reader = new FileReader()
    reader.onload=(e)=>{
        console.log(e);
        let base64string=e.target.result.split(",")[1]
        user.file={
        mime_type:file.type,
        data: base64string
    }
    }
    reader.readAsDataURL(file);
})

imagebtn.addEventListener("click",()=>{
    imagebtn.querySelector("input").click();
})