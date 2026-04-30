let fileData = [];
let currentFile = null;

document.getElementById("fileInput").addEventListener("change", function(e){
  currentFile = e.target.files[0];
  document.getElementById("fileName").innerText = currentFile.name;
});

function saveFile(){
  const name = document.getElementById("nameInput").value;
  if(!currentFile || !name) return;

  const ext = currentFile.name.split('.').pop();

  fileData.push({
    file: currentFile,
    name: name + "." + ext
  });

  document.getElementById("count").innerText = "已保存 " + fileData.length + " 张";

  document.getElementById("fileInput").value = "";
  document.getElementById("nameInput").value = "";
  document.getElementById("fileName").innerText = "";
  currentFile = null;
}

async function downloadZip(){
  const zip = new JSZip();

  fileData.forEach(item=>{
    zip.file(item.name, item.file);
  });

  const content = await zip.generateAsync({type:"blob"});

  const a = document.createElement("a");
  a.href = URL.createObjectURL(content);
  a.download = "images.zip";
  a.click();
}
