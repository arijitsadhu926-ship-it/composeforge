async function generate(){

const appName=
document.getElementById('appname').value

const port=
document.getElementById('port').value

const database=
document.getElementById('db').checked

const res=await fetch(
'http://localhost:5000/generate-compose',
{
method:'POST',
headers:{
'Content-Type':'application/json'
},
body:JSON.stringify({
appName,
port,
database
})
}
)

const data=await res.json()

document.getElementById('output').innerText=
data.yaml

}

function copyYaml(){
navigator.clipboard.writeText(
document.getElementById('output').innerText
)

alert("Copied!")
}